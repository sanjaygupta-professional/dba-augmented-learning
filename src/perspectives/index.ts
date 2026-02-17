export interface Perspective {
  id: string;
  name: string;
  buildPrompt(topicTitle: string, topicContent: string): string;
}

import { smart10yo } from "./smart-10yo.js";
import { tenthGrader } from "./10th-grader.js";
import { businessExec } from "./business-exec.js";
import { aiResearcher } from "./ai-researcher.js";
import { luminariesPanel } from "./luminaries-panel.js";
import { firstPrinciples } from "./first-principles.js";

export const ALL_PERSPECTIVES: Perspective[] = [
  smart10yo,
  tenthGrader,
  businessExec,
  aiResearcher,
  luminariesPanel,
  firstPrinciples,
];
