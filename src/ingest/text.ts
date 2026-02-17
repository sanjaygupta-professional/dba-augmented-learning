import { readFile } from "node:fs/promises";
import type { IngestResult } from "./youtube.js";

export async function ingestText(filePath: string): Promise<IngestResult> {
  const content = await readFile(filePath, "utf-8");
  return {
    source: `text:${filePath}`,
    content,
  };
}
