import {
  emptyStepTexts,
  parseStepTexts,
  type StepTexts,
} from "@/lib/stepTexts";

export const PRACTICE_ID = "practice";
export const PRACTICE_ITEM_COUNT = 3;

export type PracticeItem = StepTexts;

export function emptyItems(): PracticeItem[] {
  return Array.from({ length: PRACTICE_ITEM_COUNT }, emptyStepTexts);
}

export function parseItems(value: unknown): PracticeItem[] {
  const list = Array.isArray(value) ? value : [];
  return Array.from({ length: PRACTICE_ITEM_COUNT }, (_, i) =>
    parseStepTexts(list[i]),
  );
}
