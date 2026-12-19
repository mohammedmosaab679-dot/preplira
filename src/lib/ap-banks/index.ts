import type { ApBank } from "../ap-forms";

/**
 * Subjects with full practice exams. Each bank loads only when a student opens that subject,
 * so the AP page stays small.
 */
export const AP_EXAM_SUBJECTS = [
  "calculus-ab",
  "precalculus",
  "statistics",
  "biology",
  "us-history",
] as const;
export type ApExamSubject = (typeof AP_EXAM_SUBJECTS)[number];

type Part = Partial<Pick<ApBank, "mcq" | "mcqTemplates" | "frq" | "frqTemplates">>;

/** Joins a subject's files; a subject may spread its questions over several files. */
const join = async (slug: string, ...parts: Promise<Part>[]): Promise<ApBank> => {
  const all = await Promise.all(parts);
  return {
    slug,
    mcq: all.flatMap((p) => p.mcq ?? []),
    mcqTemplates: all.flatMap((p) => p.mcqTemplates ?? []),
    frq: all.flatMap((p) => p.frq ?? []),
    frqTemplates: all.flatMap((p) => p.frqTemplates ?? []),
  };
};

export const AP_BANKS: Record<ApExamSubject, () => Promise<ApBank>> = {
  "calculus-ab": () =>
    join(
      "calculus-ab",
      import("./calculus-ab-mcq").then((m) => m.CALCULUS_AB_MCQ),
      import("./calculus-ab-frq").then((m) => m.CALCULUS_AB_FRQ),
    ),
  precalculus: () =>
    join(
      "precalculus",
      import("./precalculus-mcq").then((m) => m.PRECALCULUS_MCQ),
      import("./precalculus-frq").then((m) => m.PRECALCULUS_FRQ),
    ),
  statistics: () =>
    join(
      "statistics",
      import("./statistics-mcq").then((m) => m.STATISTICS_MCQ),
      import("./statistics-frq").then((m) => m.STATISTICS_FRQ),
    ),
  biology: () =>
    join(
      "biology",
      import("./biology-mcq").then((m) => m.BIOLOGY_MCQ),
      import("./biology-frq").then((m) => m.BIOLOGY_FRQ),
      import("./biology-frq-2").then((m) => m.BIOLOGY_FRQ_2),
    ),
  "us-history": () =>
    join(
      "us-history",
      import("./us-history-mcq").then((m) => m.US_HISTORY_MCQ),
      import("./us-history-mcq-2").then((m) => m.US_HISTORY_MCQ_2),
      import("./us-history-mcq-3").then((m) => m.US_HISTORY_MCQ_3),
      import("./us-history-frq").then((m) => m.US_HISTORY_FRQ),
    ),
};
