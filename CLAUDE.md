# DBA Augmented Learning

Content transformation pipeline for DBA lecture materials. Takes lecture inputs (YouTube transcripts, PDFs, chat logs) and generates multi-perspective Markdown documents per topic.

## Quick Start

```bash
# Install dependencies
npm install

# Copy .env.example to .env and add your Anthropic API key
cp .env.example .env

# Process a lecture
npx tsx src/cli.ts process --lecture lecture-01

# Process with specific perspectives only
npx tsx src/cli.ts process --lecture lecture-01 --perspectives smart-10yo,business-exec
```

## Architecture

```
Input (input/lecture-XX/) → Ingest → Topic Extract (Claude) → Perspective Generate (Claude) → Markdown (output/)
```

- **Ingest layer** (`src/ingest/`): YouTube transcripts, PDFs, text files → unified `{ source, content }`
- **Topic extraction** (`src/pipeline/topic-extractor.ts`): Claude identifies distinct topics from combined content
- **Perspective generation** (`src/pipeline/perspective-gen.ts`): Each topic × each perspective = one Claude call
- **Perspectives** (`src/perspectives/`): Prompt templates — smart-10yo, 10th-grader, business-exec, ai-researcher, luminaries-panel, first-principles
- **Output** (`src/output/markdown-writer.ts`): Writes formatted Markdown with YAML frontmatter

## Commands

- `npx tsx src/cli.ts process --lecture <name>` — Run full pipeline
- `npm run typecheck` — Type check

## Adding a Perspective

1. Create `src/perspectives/my-perspective.ts` exporting a `Perspective` object
2. Add it to the `ALL_PERSPECTIVES` array in `src/perspectives/index.ts`

## Input Format

Place materials in `input/<lecture-name>/`:
- `video-url.txt` — One YouTube URL per line
- `*.pdf` — Lecture slides or readings
- `*.txt` / `*.csv` — Chat logs or notes
