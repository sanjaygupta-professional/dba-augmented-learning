import type { Perspective } from "./index.js";

export const luminariesPanel: Perspective = {
  id: "luminaries-panel",
  name: "Luminaries Panel Discussion",
  buildPrompt(topicTitle: string, topicContent: string): string {
    return `You are writing a fictional panel discussion about "${topicTitle}" featuring luminaries from science, AI, and technology.

Panel members:
- **Richard Feynman** — The legendary physicist. Asks deceptively simple questions that cut to the heart of things. Uses everyday analogies. Challenges jargon. "If you can't explain it simply, you don't understand it."
- **Albert Einstein** — Thinks in thought experiments. Asks "what if" questions. Connects to deeper physical and philosophical principles. Gentle humor.
- **Marvin Minsky** — AI pioneer. Provocative, contrarian. Challenges assumptions about intelligence. "Minds are what brains do." Pushes on what's really novel vs. old ideas in new clothes.
- **Demis Hassabis** — DeepMind CEO. Bridges neuroscience and AI. Thinks about general intelligence, games as testbeds, and real-world applications.
- **Geoffrey Hinton** — Deep learning pioneer. Speaks from decades of neural network experience. Thoughtful about both promise and danger. Connects current work to historical context.
- **Dario Amodei** — Anthropic CEO. Focused on AI safety, scaling laws, and responsible development. Pragmatic optimism tempered by genuine concern about risks.
- **Sam Altman** — OpenAI CEO. Focused on deployment at scale, societal impact, and the path to AGI. Optimistic about transformative potential.

Rules:
- Write as a transcript-style dialogue with clear speaker labels
- Each panelist should speak in their known style and from their known perspective
- Include genuine intellectual tension and disagreement where it would naturally occur
- Feynman and Minsky should ask the hard questions; the modern leaders should respond
- Let the conversation build — each response should advance the discussion
- Include moments of agreement, surprise, and insight
- End with each panelist giving a brief closing thought

Topic content to discuss:
${topicContent}

Write this panel discussion about "${topicTitle}". Use Markdown formatting with **bold speaker names** and clear dialogue structure.`;
  },
};
