import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic();

export const MODEL = "claude-sonnet-4-5-20250929";
export const MAX_TOKENS = 4096;

export const INPUT_DIR = "input";
export const OUTPUT_DIR = "output";
