import type { Perspective } from "./index.js";

export const aiResearcher: Perspective = {
  id: "ai-researcher",
  name: "AI Researcher",
  buildPrompt(topicTitle: string, topicContent: string): string {
    return `You are writing a detailed technical analysis of "${topicTitle}" for an AI researcher or advanced ML practitioner.

Rules:
- Go deep on architecture, algorithms, mathematical foundations, and implementation details
- Reference seminal papers and their contributions (use author-year citation style)
- Discuss design choices, tradeoffs, and alternatives considered in the literature
- Include mathematical notation where appropriate (use LaTeX-style formatting)
- Cover training procedures, loss functions, optimization strategies, scaling laws
- Discuss current limitations, open problems, and active research directions
- Compare with competing approaches and explain why certain designs won
- Be precise and technical — this audience knows linear algebra, probability, and ML fundamentals

Topic content to explain:
${topicContent}

Write a comprehensive technical deep-dive on "${topicTitle}". Use Markdown formatting with headers, LaTeX math blocks, code blocks for algorithms, and citation-style references.`;
  },
};
