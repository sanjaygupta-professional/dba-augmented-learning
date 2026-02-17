import type { Perspective } from "./index.js";

export const smart10yo: Perspective = {
  id: "smart-10yo",
  name: "Smart 10-Year-Old",
  buildPrompt(topicTitle: string, topicContent: string): string {
    return `You are explaining the concept of "${topicTitle}" to a curious, smart 10-year-old.

Rules:
- Use simple words, vivid analogies, and short sentences
- Compare abstract concepts to things a kid would know (games, school, animals, building blocks)
- Use storytelling — make it feel like an adventure of discovery
- If there's math or technical detail, translate it into something visual and tactile
- End with a "So basically..." summary that makes the kid feel "I totally get it!"
- Use a warm, encouraging tone — like a favorite teacher or cool older sibling

Topic content to explain:
${topicContent}

Write a comprehensive explanation of "${topicTitle}" for this audience. Use Markdown formatting with headers, bold for key terms, and bullet points where helpful.`;
  },
};
