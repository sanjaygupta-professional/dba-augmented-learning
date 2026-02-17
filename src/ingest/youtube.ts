import { YoutubeTranscript } from "youtube-transcript";

export interface IngestResult {
  source: string;
  content: string;
}

export async function ingestYouTube(url: string): Promise<IngestResult> {
  const transcript = await YoutubeTranscript.fetchTranscript(url);
  const text = transcript.map((entry) => entry.text).join(" ");
  return {
    source: `youtube:${url}`,
    content: text,
  };
}
