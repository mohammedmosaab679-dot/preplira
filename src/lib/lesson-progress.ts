import { LESSONS } from "./lessons";
const CHECKS_KEY = "sel:lesson-checks:v2";
const COMPLETION_KEY = "sel:lessons";
const validSlug = (slug: string) => LESSONS.some((lesson) => lesson.slug === slug);

export function readCompletedLessons(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(COMPLETION_KEY) ?? "[]");
    return Array.isArray(value)
      ? [
          ...new Set(
            value.filter((item): item is string => typeof item === "string" && validSlug(item)),
          ),
        ]
      : [];
  } catch {
    return [];
  }
}
function readChecks(): Record<string, number[]> {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(CHECKS_KEY) ?? "{}");
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value)
        .filter(([slug]) => validSlug(slug))
        .map(([slug, checks]) => [
          slug,
          Array.isArray(checks)
            ? [...new Set(checks.filter((index): index is number => index === 0 || index === 1))]
            : [],
        ]),
    );
  } catch {
    return {};
  }
}
export function readPassedChecks(slug: string): number[] {
  return readChecks()[slug] ?? [];
}
export function savePassedCheck(slug: string, index: number): boolean {
  if (!validSlug(slug) || (index !== 0 && index !== 1)) return false;
  try {
    const progress = readChecks();
    progress[slug] = [...new Set([...(progress[slug] ?? []), index])];
    localStorage.setItem(CHECKS_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}
export function saveCompletedLesson(slug: string): boolean {
  if (!validSlug(slug)) return false;
  try {
    localStorage.setItem(
      COMPLETION_KEY,
      JSON.stringify([...new Set([...readCompletedLessons(), slug])]),
    );
    return true;
  } catch {
    return false;
  }
}
