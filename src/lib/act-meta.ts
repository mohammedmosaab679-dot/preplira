import type { ActTestSectionId } from "./act-content";

/**
 * The small facts about ACT forms the page needs before the question pools load. Kept apart from
 * act-forms.ts so the route can load the pools on demand instead of in the main bundle.
 */
export type ActSeries = 1 | 2;
export const ACT_FORMS_PER_SERIES = 500;
/** Forms 1 to 100 of each series are free; the rest need Pro. */
export const ACT_FREE_FORMS = 100;

export const ACT_FORM_COUNTS: Record<ActTestSectionId, number> = {
  english: 50,
  math: 45,
  reading: 36,
  science: 40,
};
export const ACT_FORM_MINUTES: Record<ActTestSectionId, number> = {
  english: 35,
  math: 50,
  reading: 40,
  science: 40,
};

export const actFormIsFree = (form: number) => form <= ACT_FREE_FORMS;
