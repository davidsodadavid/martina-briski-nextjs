import type { Locale } from "@/lib/i18n/shared";
import { pick } from "@/lib/localized";
import {
  emptyStepTexts,
  parseStepTexts,
  localizeStepTexts,
  type StepTexts,
} from "@/lib/stepTexts";

export const PROGRAM_STEP_COUNT = 5;

export type ProgramStep = StepTexts & { image: string };

export function emptySteps(): ProgramStep[] {
  return Array.from({ length: PROGRAM_STEP_COUNT }, () => ({
    ...emptyStepTexts(),
    image: "",
  }));
}

export function parseSteps(value: unknown): ProgramStep[] {
  const list = Array.isArray(value) ? value : [];
  return Array.from({ length: PROGRAM_STEP_COUNT }, (_, i) => {
    const step = list[i] as Record<string, unknown> | undefined;
    return {
      ...parseStepTexts(step),
      image: typeof step?.image === "string" ? step.image : "",
    };
  });
}

export const localizeSteps = localizeStepTexts<ProgramStep>;

/** A program's name in `locale`. */
export function programName(
  program: { name: string; nameEn?: string | null },
  locale: Locale,
): string {
  return pick(locale, program.name, program.nameEn);
}
