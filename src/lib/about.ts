import {
  emptyStepTexts,
  parseStepTexts,
  type StepTexts,
} from "@/lib/stepTexts";

export const ABOUT_ID = "about";
export const ABOUT_STEP_COUNT = 4;

export type AboutStep = StepTexts & { image: string };

export function emptySteps(): AboutStep[] {
  return Array.from({ length: ABOUT_STEP_COUNT }, () => ({
    ...emptyStepTexts(),
    image: "",
  }));
}

export function parseSteps(value: unknown): AboutStep[] {
  const list = Array.isArray(value) ? value : [];
  return Array.from({ length: ABOUT_STEP_COUNT }, (_, i) => {
    const step = list[i] as Record<string, unknown> | undefined;
    return {
      ...parseStepTexts(step),
      image: typeof step?.image === "string" ? step.image : "",
    };
  });
}
