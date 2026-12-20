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
  "physics-c-mechanics",
  "physics-c-electricity-and-magnetism",
  "computer-science-a",
  "computer-science-principles",
  "world-history",
  "european-history",
  "comparative-government",
  "human-geography",
  "african-american-studies",
  "english-language",
  "english-literature",
  "latin",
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
  "environmental-science",
  "chemistry",
  "calculus-bc",
  "physics-1",
  "microeconomics",
  "physics-2",
  "computer-science-a",
  "english-language",
  "physics-c-mechanics",
  "physics-c-electricity-and-magnetism",
  "computer-science-principles",
  "english-literature",
  "latin",
  "us-government",
  "psychology",
  "comparative-government",
  "human-geography",
  "european-history",
  "african-american-studies",
  "world-history",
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
  microeconomics: () =>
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
  "physics-c-mechanics": () =>
    join(
      "physics-c-mechanics",
      import("./physics-c-mechanics-mcq").then((m) => m.PHYSICS_C_MECHANICS_MCQ),
      import("./physics-c-mechanics-frq").then((m) => m.PHYSICS_C_MECHANICS_FRQ),
    ),
  "physics-c-electricity-and-magnetism": () =>
    join(
      "physics-c-electricity-and-magnetism",
      import("./physics-c-electricity-and-magnetism-mcq").then(
        (m) => m.PHYSICS_C_ELECTRICITY_AND_MAGNETISM_MCQ,
      ),
      import("./physics-c-electricity-and-magnetism-frq").then(
        (m) => m.PHYSICS_C_ELECTRICITY_AND_MAGNETISM_FRQ,
      ),
    ),
  "computer-science-a": () =>
    join(
      "computer-science-a",
      import("./computer-science-a-mcq").then((m) => m.COMPUTER_SCIENCE_A_MCQ),
      import("./computer-science-a-frq").then((m) => m.COMPUTER_SCIENCE_A_FRQ),
    ),
  "computer-science-principles": () =>
    join(
      "computer-science-principles",
      import("./computer-science-principles-mcq").then((m) => m.COMPUTER_SCIENCE_PRINCIPLES_MCQ),
      import("./computer-science-principles-frq").then((m) => m.COMPUTER_SCIENCE_PRINCIPLES_FRQ),
    ),
  "world-history": () =>
    join(
      "world-history",
      import("./world-history-mcq").then((m) => m.WORLD_HISTORY_MCQ),
      import("./world-history-frq").then((m) => m.WORLD_HISTORY_FRQ),
    ),
  "european-history": () =>
    join(
      "european-history",
      import("./european-history-mcq").then((m) => m.EUROPEAN_HISTORY_MCQ),
      import("./european-history-frq").then((m) => m.EUROPEAN_HISTORY_FRQ),
    ),
  "comparative-government": () =>
    join(
      "comparative-government",
      import("./comparative-government-mcq").then((m) => m.COMPARATIVE_GOVERNMENT_MCQ),
      import("./comparative-government-frq").then((m) => m.COMPARATIVE_GOVERNMENT_FRQ),
    ),
  "human-geography": () =>
    join(
      "human-geography",
      import("./human-geography-mcq").then((m) => m.HUMAN_GEOGRAPHY_MCQ),
      import("./human-geography-frq").then((m) => m.HUMAN_GEOGRAPHY_FRQ),
    ),
  "african-american-studies": () =>
    join(
      "african-american-studies",
      import("./african-american-studies-mcq").then((m) => m.AFRICAN_AMERICAN_STUDIES_MCQ),
      import("./african-american-studies-frq").then((m) => m.AFRICAN_AMERICAN_STUDIES_FRQ),
    ),
  "english-language": () =>
    join(
      "english-language",
      import("./english-language-mcq").then((m) => m.ENGLISH_LANGUAGE_MCQ),
      import("./english-language-mcq-2").then((m) => m.ENGLISH_LANGUAGE_MCQ_2),
      import("./english-language-frq").then((m) => m.ENGLISH_LANGUAGE_FRQ),
    ),
  "english-literature": () =>
    join(
      "english-literature",
      import("./english-literature-mcq").then((m) => m.ENGLISH_LITERATURE_MCQ),
      import("./english-literature-frq").then((m) => m.ENGLISH_LITERATURE_FRQ),
    ),
  latin: () =>
    join(
      "latin",
      import("./latin-mcq").then((m) => m.LATIN_MCQ),
      import("./latin-frq").then((m) => m.LATIN_FRQ),
    ),
};
