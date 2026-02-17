import { readFile } from "node:fs/promises";
import { PDFParse } from "pdf-parse";
import type { IngestResult } from "./youtube.js";

export async function ingestPDF(filePath: string): Promise<IngestResult> {
  const buffer = await readFile(filePath);
  const pdf = new PDFParse({ data: new Uint8Array(buffer) });
  const result = await pdf.getText();
  await pdf.destroy();
  return {
    source: `pdf:${filePath}`,
    content: result.text,
  };
}
