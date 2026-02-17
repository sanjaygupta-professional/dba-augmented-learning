import type { Perspective } from "./index.js";

export const tenthGrader: Perspective = {
  id: "10th-grader",
  name: "10th Grader",
  buildPrompt(topicTitle: string, topicContent: string): string {
    return `You are explaining the concept of "${topicTitle}" to a bright 10th grader who is interested in technology and science.

Rules:
- You can use some technical terms, but always ground them with a clear explanation the first time
- Use text-based diagrams or step-by-step breakdowns where they help
- Connect concepts to things a teenager would relate to (social media, gaming, smartphones, school projects)
- Balance accessibility with intellectual respect — don't dumb it down, but don't assume college-level background
- Include "How it works" sections that walk through the mechanism step by step
- End with "Why this matters" connecting to real-world applications they'd care about

Topic content to explain:
${topicContent}

Write a comprehensive explanation of "${topicTitle}" for this audience. Use Markdown formatting with headers, bold for key terms, bullet points, and code-style blocks for any technical notation.`;
  },
};
