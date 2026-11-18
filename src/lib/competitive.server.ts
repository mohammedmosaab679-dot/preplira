import { ALL_EXAM_QUESTIONS, selectModule, type Difficulty, type ExamQuestion } from "./exam-bank";
import { ARENA_SECONDS, isRainDuration, type ArenaMode, type RainDuration } from "./competitive";
import { mathModuleTwoTraits } from "./math-module-two";
import { mathFamilyId, mathHash } from "./varied-math";

export type ArenaAnswer = { picked: string; correct: boolean };
type RainSlot = {
  variants: Record<Difficulty, ExamQuestion>;
  challenge?: true;
  rainDuration?: RainDuration;
};
export type ArenaPaper = Array<ExamQuestion | RainSlot>;

export function paperRainDuration(paper: ArenaPaper): RainDuration {
  const first = paper[0];
  return first && "rainDuration" in first && isRainDuration(first.rainDuration)
    ? first.rainDuration
    : ARENA_SECONDS.rain;
}

function shuffled<T>(values: T[], seed: number): T[] {
  const items = [...values];
  let state = seed >>> 0;
  for (let i = items.length - 1; i > 0; i--) {
    state = mathHash(state + 0x9e3779b9);
    const j = state % (i + 1);
    [items[i], items[j]] = [items[j]!, items[i]!];
  }
  return items;
}

export function rainPromptKey(question: ExamQuestion) {
  return `${question.passage ?? ""} ${question.prompt}`.replace(/\s+/g, " ").trim().toLowerCase();
}

function rainFamily(question: ExamQuestion) {
  return question.section === "math" ? mathFamilyId(question.id) : question.skill;
}

function rainTrack(pool: ExamQuestion[], size: number, seed: number, seen: Set<string>) {
  const families = new Map<string, ExamQuestion[]>();
  for (const question of shuffled(pool, seed)) {
    const family = rainFamily(question);
    const variants = families.get(family);
    if (variants) variants.push(question);
    else families.set(family, [question]);
  }
  const questions: ExamQuestion[] = [];
  const remaining = [...families.values()].map((family) => family.reverse());
  while (questions.length < size && remaining.some((family) => family.length)) {
    for (const family of remaining) {
      let question = family.pop();
      while (question && seen.has(rainPromptKey(question))) question = family.pop();
      if (!question) continue;
      seen.add(rainPromptKey(question));
      questions.push(question);
      if (questions.length === size) break;
    }
  }
  return questions;
}

export function rainCorrectStreak(answers: Record<string, ArenaAnswer>, index: number) {
  let count = 0;
  while (index > 0 && answers[--index]?.correct === true) count++;
  return count;
}

export function arenaQuestionAt(
  paper: ArenaPaper,
  index: number,
  answers: Record<string, ArenaAnswer>,
) {
  const slot = paper[index];
  if (!slot || !("variants" in slot)) return slot;
  if (slot.challenge) return slot.variants.advanced;
  const streak = rainCorrectStreak(answers, index);
  return slot.variants[streak >= 6 ? "advanced" : streak >= 3 ? "standard" : "foundation"];
}

function rainPaper(seed: number): RainSlot[] {
  const reading = ALL_EXAM_QUESTIONS.filter((q) => q.section === "rw");
  const math = ALL_EXAM_QUESTIONS.filter((q) => q.section === "math");
  const seen = new Set<string>();
  const veryHard = rainTrack(
    math.filter((q) => mathModuleTwoTraits(q.id)?.level === "very-hard"),
    45,
    seed + 5,
    seen,
  );
  const hard = rainTrack(
    math.filter((q) => mathModuleTwoTraits(q.id)?.level === "hard"),
    45,
    seed + 11,
    seen,
  );
  const hardReading = [
    ...rainTrack(
      reading.filter((q) => q.id.startsWith("extended-rw-long-")),
      30,
      seed + 2,
      seen,
    ),
  ];
  if (hardReading.length < 30) {
    hardReading.push(
      ...rainTrack(
        reading.filter((q) => q.difficulty === "advanced"),
        30 - hardReading.length,
        seed + 3,
        seen,
      ),
    );
  }
  const readingStandard = reading.filter((q) => q.difficulty === "standard");
  const foundationReading = rainTrack(
    reading.filter((q) => q.difficulty === "foundation"),
    30,
    seed,
    seen,
  );
  foundationReading.push(
    ...rainTrack(readingStandard, 30 - foundationReading.length, seed + 7, seen),
  );
  const readingTracks = {
    foundation: foundationReading,
    standard: rainTrack(readingStandard, 30, seed + 1, seen),
    advanced: hardReading,
  };
  const mathTracks = {
    foundation: rainTrack(
      math.filter((q) => q.difficulty === "foundation"),
      90,
      seed + 3,
      seen,
    ),
    standard: rainTrack(
      math.filter((q) => q.difficulty === "standard"),
      90,
      seed + 4,
      seen,
    ),
    advanced: Array.from(
      { length: 90 },
      (_, index) => (index % 2 === 0 ? veryHard : hard)[Math.floor(index / 2)]!,
    ),
  };
  // Keep the same section mix across all difficulty tracks and players.
  return Array.from({ length: 120 }, (_, slot) => {
    const group = Math.floor(slot / 4);
    const readingSlot = slot % 4 === 0;
    const index = readingSlot ? group : slot - group - 1;
    const track = readingSlot ? readingTracks : mathTracks;
    return {
      ...(!readingSlot && (slot + 1) % 8 === 0 ? { challenge: true as const } : {}),
      variants: {
        foundation: track.foundation[index]!,
        standard: track.standard[index]!,
        advanced: track.advanced[index]!,
      },
    };
  });
}

export function createArenaPaper(mode: "full", seed: number): ExamQuestion[];
export function createArenaPaper(
  mode: "rain",
  seed: number,
  rainDuration?: RainDuration,
): RainSlot[];
export function createArenaPaper(
  mode: ArenaMode,
  seed: number,
  rainDuration?: RainDuration,
): ArenaPaper;
export function createArenaPaper(
  mode: ArenaMode,
  seed: number,
  rainDuration?: RainDuration,
): ArenaPaper {
  if (mode === "rain") {
    const paper = rainPaper(seed);
    if (rainDuration !== undefined) paper[0]!.rainDuration = rainDuration;
    return paper;
  }
  const r1 = selectModule("rw", 1, seed, []);
  const r2 = selectModule(
    "rw",
    2,
    seed + 21,
    r1.map((q) => q.id),
    "hard",
  );
  const m1 = selectModule("math", 1, seed + 321, []);
  const m2 = selectModule(
    "math",
    2,
    seed + 543,
    m1.map((q) => q.id),
    "hard",
  );
  return [...r1, ...r2, ...m1, ...m2];
}
