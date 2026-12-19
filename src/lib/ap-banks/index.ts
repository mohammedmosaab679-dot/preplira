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
  "calculus-bc",
  "chemistry",
  "physics-1",
  "us-government",
  "psychology",
  "macroeconomics",
  "microeconomics",
  "environmental-science",
  "physics-2",
] as const;
export type ApExamSubject = (typeof AP_EXAM_SUBJECTS)[number];

/** Subjects whose questions are written; only these appear on the AP exams page. */
export const AP_READY_SUBJECTS: readonly ApExamSubject[] = [
  "calculus-ab",
  "precalculus",
  "statistics",
  "biology",
  "us-history",
  "macroeconomics",
];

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
  "calculus-bc": () =>
    join(
      "calculus-bc",
      import("./calculus-bc-mcq").then((m) => m.CALCULUS_BC_MCQ),
      import("./calculus-bc-frq").then((m) => m.CALCULUS_BC_FRQ),
    ),
  chemistry: () =>
    join(
      "chemistry",
      import("./chemistry-mcq").then((m) => m.CHEMISTRY_MCQ),
      import("./chemistry-frq").then((m) => m.CHEMISTRY_FRQ),
    ),
  "physics-1": () =>
    join(
      "physics-1",
      import("./physics-1-mcq").then((m) => m.PHYSICS_1_MCQ),
      import("./physics-1-frq").then((m) => m.PHYSICS_1_FRQ),
    ),
  "us-government": () =>
    join(
      "us-government",
      import("./us-government-mcq").then((m) => m.US_GOVERNMENT_MCQ),
      import("./us-government-frq").then((m) => m.US_GOVERNMENT_FRQ),
    ),
  psychology: () =>
    join(
      "psychology",
      import("./psychology-mcq").then((m) => m.PSYCHOLOGY_MCQ),
      import("./psychology-frq").then((m) => m.PSYCHOLOGY_FRQ),
    ),
  macroeconomics: () =>
    join(
      "macroeconomics",
      import("./macroeconomics-mcq").then((m) => m.MACROECONOMICS_MCQ),
      import("./macroeconomics-frq").then((m) => m.MACROECONOMICS_FRQ),
    ),
  "microeconomics": () =>
    join(
      "microeconomics",
      import("./microeconomics-mcq").then((m) => m.MICROECONOMICS_MCQ),
      import("./microeconomics-frq").then((m) => m.MICROECONOMICS_FRQ),
    ),
  "environmental-science": () =>
    join(
      "environmental-science",
      import("./environmental-science-mcq").then((m) => m.ENVIRONMENTAL_SCIENCE_MCQ),
      import("./environmental-science-frq").then((m) => m.ENVIRONMENTAL_SCIENCE_FRQ),
    ),
  "physics-2": () =>
    join(
      "physics-2",
      import("./physics-2-mcq").then((m) => m.PHYSICS_2_MCQ),
      import("./physics-2-frq").then((m) => m.PHYSICS_2_FRQ),
    ),
};
