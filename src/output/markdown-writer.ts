import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { OUTPUT_DIR } from "../config.js";
import type { PerspectiveResult } from "../pipeline/perspective-gen.js";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function buildMarkdown(result: PerspectiveResult, lecture: string): string {
  const date = new Date().toISOString().split("T")[0];
  return `---
lecture: ${lecture}
topic: ${result.topicTitle}
perspective: ${result.perspectiveName}
generated: ${date}
---

# ${result.topicTitle}

**Perspective:** ${result.perspectiveName}

---

${result.markdown}
`;
}

export async function writePerspective(
  result: PerspectiveResult,
  lecture: string
): Promise<string> {
  const topicSlug = `${result.topicId}-${slugify(result.topicTitle)}`;
  const dir = join(OUTPUT_DIR, lecture, topicSlug);
  await mkdir(dir, { recursive: true });

  const filePath = join(dir, `${result.perspectiveId}.md`);
  await writeFile(filePath, buildMarkdown(result, lecture), "utf-8");
  return filePath;
}
