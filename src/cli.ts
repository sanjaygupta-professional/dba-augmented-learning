import { Command } from "commander";
import { readdir, readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import { ingestYouTube } from "./ingest/youtube.js";
import { ingestPDF } from "./ingest/pdf.js";
import { ingestText } from "./ingest/text.js";
import { extractTopics } from "./pipeline/topic-extractor.js";
import { generatePerspective } from "./pipeline/perspective-gen.js";
import { ALL_PERSPECTIVES } from "./perspectives/index.js";
import { writePerspective } from "./output/markdown-writer.js";
import { INPUT_DIR } from "./config.js";
import type { IngestResult } from "./ingest/youtube.js";

const program = new Command();

program
  .name("dba-learn")
  .description("Transform lecture materials into multi-perspective documents")
  .version("1.0.0");

program
  .command("process")
  .description("Process a lecture folder into perspective documents")
  .requiredOption("--lecture <name>", "Lecture folder name (e.g. lecture-01)")
  .option(
    "--perspectives <ids>",
    "Comma-separated perspective IDs to generate (default: all)"
  )
  .action(async (opts) => {
    const lecture: string = opts.lecture;
    const lectureDir = join(INPUT_DIR, lecture);

    console.log(`\n📂 Processing lecture: ${lecture}`);
    console.log(`   Input: ${lectureDir}/\n`);

    // 1. Ingest all sources
    const sources: IngestResult[] = [];
    let files: string[];
    try {
      files = await readdir(lectureDir);
    } catch {
      console.error(`❌ Lecture folder not found: ${lectureDir}/`);
      console.error(`   Create it and add your materials (PDFs, .txt, video-url.txt)`);
      process.exit(1);
    }

    for (const file of files) {
      const filePath = join(lectureDir, file);
      const ext = extname(file).toLowerCase();

      try {
        if (file === "video-url.txt") {
          const urls = (await readFile(filePath, "utf-8"))
            .split("\n")
            .map((u) => u.trim())
            .filter(Boolean);
          for (const url of urls) {
            console.log(`   🎥 Fetching YouTube transcript: ${url}`);
            sources.push(await ingestYouTube(url));
          }
        } else if (ext === ".pdf") {
          console.log(`   📄 Extracting PDF: ${file}`);
          sources.push(await ingestPDF(filePath));
        } else if (ext === ".txt" || ext === ".csv") {
          console.log(`   📝 Reading text: ${file}`);
          sources.push(await ingestText(filePath));
        }
      } catch (err) {
        console.error(`   ⚠️  Failed to ingest ${file}: ${err}`);
      }
    }

    if (sources.length === 0) {
      console.error("❌ No content ingested. Add materials to the lecture folder.");
      process.exit(1);
    }

    console.log(`\n✅ Ingested ${sources.length} source(s)\n`);

    // 2. Extract topics
    console.log("🔍 Extracting topics from lecture content...");
    const topics = await extractTopics(sources);
    console.log(`✅ Found ${topics.length} topic(s):\n`);
    for (const t of topics) {
      console.log(`   • ${t.id}: ${t.title}`);
    }

    // 3. Determine which perspectives to generate
    let perspectives = ALL_PERSPECTIVES;
    if (opts.perspectives) {
      const ids = (opts.perspectives as string).split(",").map((s: string) => s.trim());
      perspectives = ALL_PERSPECTIVES.filter((p) => ids.includes(p.id));
      if (perspectives.length === 0) {
        console.error(`❌ No matching perspectives for: ${ids.join(", ")}`);
        console.error(`   Available: ${ALL_PERSPECTIVES.map((p) => p.id).join(", ")}`);
        process.exit(1);
      }
    }

    // 4. Generate perspectives for each topic
    console.log(
      `\n✍️  Generating ${perspectives.length} perspective(s) × ${topics.length} topic(s) = ${perspectives.length * topics.length} document(s)\n`
    );

    let completed = 0;
    const total = topics.length * perspectives.length;

    for (const topic of topics) {
      for (const perspective of perspectives) {
        completed++;
        console.log(
          `   [${completed}/${total}] ${topic.title} → ${perspective.name}...`
        );
        const result = await generatePerspective(topic, perspective);
        const path = await writePerspective(result, lecture);
        console.log(`   ✅ ${path}`);
      }
    }

    console.log(`\n🎉 Done! Generated ${total} documents in output/${lecture}/\n`);
  });

program.parse();
