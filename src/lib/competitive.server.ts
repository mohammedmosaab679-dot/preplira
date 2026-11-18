import { ALL_EXAM_QUESTIONS, selectModule, type Difficulty, type ExamQuestion } from "./exam-bank";
import type { ArenaMode } from "./competitive";
import { mathModuleTwoTraits } from "./math-module-two";

export type ArenaAnswer = { picked: string; correct: boolean };
type RainSlot = { variants: Record<Difficulty, ExamQuestion>; challenge?: true };
export type ArenaPaper = Array<ExamQuestion | RainSlot>;

function shuffled<T>(values: T[], seed: number): T[] {
  const items = [...values];
  let state = seed >>> 0;
  for (let i = items.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [items[i], items[j]] = [items[j]!, items[i]!];
  }
  return items;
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
  const veryHard = shuffled(
    math.filter((q) => mathModuleTwoTraits(q.id)?.level === "very-hard"),
    seed + 5,
  );
  const hard = shuffled(
    math.filter((q) => mathModuleTwoTraits(q.id)?.level === "hard"),
    seed + 11,
  );
  const mixedReading = [
    ...shuffled(
      reading.filter((q) => q.difficulty === "foundation"),
      seed,
    ),
    ...shuffled(
      reading.filter((q) => q.difficulty === "standard"),
      seed + 1,
    ),
  ];
  const hardReading = [
    ...shuffled(
      reading.filter((q) => q.id.startsWith("extended-rw-long-")),
      seed + 2,
    ),
    ...shuffled(
      reading.filter(
        (q) => q.id.startsWith("extended-rw-") && !q.id.startsWith("extended-rw-long-"),
      ),
      seed + 3,
    ),
  ];
  const readingTracks = {
    foundation: mixedReading.slice(0, 30),
    standard: mixedReading.slice(30, 60),
    advanced: hardReading,
  };
  const mathTracks = {
    foundation: shuffled(
      math.filter((q) => q.difficulty === "foundation"),
      seed + 3,
    ),
    standard: shuffled(
      math.filter((q) => q.difficulty === "standard"),
      seed + 4,
    ),
    advanced: Array.from(
      { length: 90 },
      (_, index) => (index % 2 === 0 ? veryHard : hard)[Math.floor(index / 2)]!,
    ),
  };
  // Three independent tracks for each of 120 slots. Keep the section mix equal for both players.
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
export function createArenaPaper(mode: "rain", seed: number): RainSlot[];
export function createArenaPaper(mode: ArenaMode, seed: number): ArenaPaper;
export function createArenaPaper(mode: ArenaMode, seed: number): ArenaPaper {
  if (mode === "rain") return rainPaper(seed);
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
