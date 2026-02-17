import { anthropic, MODEL, MAX_TOKENS } from "../config.js";
import type { Topic } from "./topic-extractor.js";
import type { Perspective } from "../perspectives/index.js";

export interface PerspectiveResult {
  topicId: string;
  topicTitle: string;
  perspectiveId: string;
  perspectiveName: string;
  markdown: string;
}

export async function generatePerspective(
  topic: Topic,
  perspective: Perspective
): Promise<PerspectiveResult> {
  const prompt = perspective.buildPrompt(topic.title, topic.relevantContent);

  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    messages: [{ role: "user", content: prompt }],
  });

  const markdown =
    response.content[0].type === "text" ? response.content[0].text : "";

  return {
    topicId: topic.id,
    topicTitle: topic.title,
    perspectiveId: perspective.id,
    perspectiveName: perspective.name,
    markdown,
  };
}
