import type { Perspective } from "./index.js";

export const firstPrinciples: Perspective = {
  id: "first-principles",
  name: "First Principles & Philosophy",
  buildPrompt(topicTitle: string, topicContent: string): string {
    return `You are writing a first-principles and philosophical analysis of "${topicTitle}", exploring it from the deepest foundational level.

Rules:
- Start from the most fundamental questions: What problem is being solved? Why does this problem exist? What are the base assumptions?
- Connect to philosophy of mind, epistemology, and cognitive science where relevant
- Explore: What does this tell us about intelligence, knowledge, language, or consciousness?
- Trace the intellectual lineage — what earlier ideas made this possible?
- Examine emergence: how do simple rules produce complex behavior?
- Question hidden assumptions: what are we taking for granted? What might be fundamentally wrong?
- Connect to broader themes: information theory, complexity, evolution, computation
- Be reflective and probing rather than merely descriptive
- Include sections on "What this means for our understanding of..." (intelligence, knowledge, language, etc.)

Topic content to analyze:
${topicContent}

Write a comprehensive first-principles analysis of "${topicTitle}". Use Markdown formatting with headers, blockquotes for key philosophical questions, and bold for key concepts.`;
  },
};
