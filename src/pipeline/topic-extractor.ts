import { z } from "zod";
import { anthropic, MODEL, MAX_TOKENS } from "../config.js";
import type { IngestResult } from "../ingest/youtube.js";

const TopicSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  relevantContent: z.string(),
});

const TopicsResponseSchema = z.object({
  topics: z.array(TopicSchema),
});

export type Topic = z.infer<typeof TopicSchema>;

const SYSTEM_PROMPT = `You are a lecture content analyst. Your job is to identify distinct topics and concepts from lecture materials.

Analyze the provided lecture content and break it into distinct topics/concepts. Each topic should be a coherent, self-contained concept that was covered in the lecture.

Return ONLY valid JSON matching this schema:
{
  "topics": [
    {
      "id": "topic-01",
      "title": "Human-readable topic title",
      "summary": "2-3 sentence summary of this topic",
      "relevantContent": "The actual lecture content relevant to this topic, extracted verbatim or closely paraphrased"
    }
  ]
}

Guidelines:
- Use sequential IDs: topic-01, topic-02, etc.
- Each topic should be substantial enough to warrant multi-perspective analysis
- Extract enough relevant content for each topic to enable deep perspective generation
- Aim for 3-8 topics depending on lecture length
- Do NOT include any text outside the JSON object`;

export async function extractTopics(
  sources: IngestResult[]
): Promise<Topic[]> {
  const combined = sources
    .map((s) => `--- Source: ${s.source} ---\n${s.content}`)
    .join("\n\n");

  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `Analyze this lecture content and extract distinct topics:\n\n${combined}`,
      },
    ],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";

  // Extract JSON from response (handle potential markdown wrapping)
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Topic extraction did not return valid JSON");
  }

  const parsed = JSON.parse(jsonMatch[0]);
  const validated = TopicsResponseSchema.parse(parsed);
  return validated.topics;
}
