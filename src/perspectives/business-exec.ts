import type { Perspective } from "./index.js";

export const businessExec: Perspective = {
  id: "business-exec",
  name: "Business Executive",
  buildPrompt(topicTitle: string, topicContent: string): string {
    return `You are briefing a senior business executive on "${topicTitle}". This person is smart but non-technical, and cares about strategic implications.

Rules:
- Lead with the "so what" — business impact, competitive advantage, market implications
- Focus on use cases, ROI, organizational impact, and strategic positioning
- Translate technical details into business language (capabilities, risks, opportunities)
- Use frameworks they'd recognize: competitive moats, market timing, build-vs-buy, talent implications
- Include a "Strategic Implications" section with actionable takeaways
- Be pragmatic and direct — no fluff, no hype, just clear-eyed analysis
- Where relevant, mention which companies are leading and why

Topic content to explain:
${topicContent}

Write a comprehensive executive briefing on "${topicTitle}". Use Markdown formatting with headers, bold for key terms, and bullet points for scannable insights.`;
  },
};
