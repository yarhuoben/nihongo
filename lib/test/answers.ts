import { evaluateHandwriting } from "@/lib/test/ocr";
import type { WritingEvaluator } from "@/lib/test/types";

export function normalizeRomaji(value: string): string {
  return value.trim().toLowerCase().normalize("NFKC");
}

export function isRomajiCorrect(input: string, answer: string): boolean {
  return normalizeRomaji(input) === normalizeRomaji(answer);
}

export const defaultWritingEvaluator: WritingEvaluator = {
  evaluate: evaluateHandwriting,
};
