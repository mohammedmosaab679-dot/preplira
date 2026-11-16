export const EXAM_LIBRARY_CHECKED = "2026-11-16";
export const OFFICIAL_PRACTICE_SOURCE =
  "https://satsuite.collegeboard.org/practice/practice-tests/paper";
export const EXAM_PROVIDERS = [
  {
    id: "bluebook",
    name: "Bluebook",
    category: "Official adaptive exams",
    description:
      "Take College Board's full-length adaptive tests in Bluebook. Results stay in My Practice.",
    url: "https://satsuite.collegeboard.org/practice/practice-tests/bluebook",
    badge: "College Board",
  },
  {
    id: "flashsat",
    name: "FlashSAT",
    category: "Independent practice",
    description:
      "Explore FlashSAT's practice test catalog. Account and payment requirements are set by FlashSAT.",
    url: "https://flashsat.net/resources/practice-tests",
    badge: "External platform",
  },
  {
    id: "collegeboard-bank",
    name: "Official Question Bank",
    category: "Official skill practice",
    description:
      "Find released College Board questions by section and skill in its own question bank.",
    url: "https://satsuitequestionbank.collegeboard.org/",
    badge: "College Board",
  },
  {
    id: "khan",
    name: "Khan Academy",
    category: "Guided SAT preparation",
    description: "Use Official Digital SAT Prep to work on Reading & Writing and Math skills.",
    url: "https://www.khanacademy.org/test-prep/sat",
    badge: "Official SAT Prep",
  },
] as const;
// All 24 URLs were resolved from College Board's current paper practice catalog.
export const OFFICIAL_PAPERS = [4, 5, 6, 7, 8, 9, 10, 11].map((number) => ({
  id: `official-${number}`,
  number,
  title: `SAT Practice Test ${number}`,
  paper: `https://satsuite.collegeboard.org/media/pdf/sat-practice-test-${number}-digital.pdf`,
  scoring: `https://satsuite.collegeboard.org/media/pdf/scoring-sat-practice-test-${number}-digital.pdf`,
  answers: `https://satsuite.collegeboard.org/media/pdf/sat-practice-test-${number}-answers-digital.pdf`,
}));
export const PAST_SITTINGS = [
  "2025-03-08",
  "2025-05-03",
  "2025-06-07",
  "2025-08-23",
  "2025-09-13",
  "2025-10-04",
  "2025-11-08",
  "2025-12-06",
  "2026-03-14",
  "2026-05-02",
  "2026-06-06",
  "2026-08-22",
  "2026-09-12",
  "2026-10-03",
];
