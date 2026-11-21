import type { ExamQuestion } from "./exam-bank";
import type { TeamSize } from "./arena-tournaments";
export type ArenaMode = "full" | "rain";
export const CREDIT_RANKS = [
  { name: "Unranked", min: 0, color: "#87938f" },
  { name: "Bronze", min: 100, color: "#b77b50" },
  { name: "Silver", min: 200, color: "#9baab5" },
  { name: "Gold", min: 400, color: "#d8ac45" },
  { name: "Platinum", min: 700, color: "#6db5ae" },
  { name: "Diamond", min: 1000, color: "#78b9e6" },
  { name: "Elite", min: 1300, color: "#ac8de7" },
  { name: "Champion", min: 1600, color: "#ea8766" },
  { name: "Master", min: 2000, color: "#e4bf61" },
] as const;
export function creditRank(earned: number, promoted = false) {
  const value = Math.max(0, Number.isFinite(earned) ? earned : 0);
  const next = CREDIT_RANKS.findIndex((rank) => rank.min > value);
  if (next === -1) return CREDIT_RANKS[8];
  return CREDIT_RANKS[next - (promoted ? 0 : 1)]!;
}
export function nextCreditRank(earned: number, promoted = false) {
  const next = CREDIT_RANKS.findIndex((rank) => rank.min > Math.max(0, earned));
  if (next < 0 || next + Number(promoted) >= CREDIT_RANKS.length) return null;
  return { ...CREDIT_RANKS[next + Number(promoted)]!, min: CREDIT_RANKS[next]!.min };
}
export const FULL_PHASES = [
  { key: "rw1", label: "Reading & Writing · Module 1", seconds: 1920, from: 0, count: 27 },
  { key: "rw2", label: "Reading & Writing · Module 2", seconds: 1920, from: 27, count: 27 },
  { key: "break", label: "10-minute break", seconds: 600, from: 54, count: 0 },
  { key: "math1", label: "Math · Module 1", seconds: 2100, from: 54, count: 22 },
  { key: "math2", label: "Math · Module 2", seconds: 2100, from: 76, count: 22 },
] as const;
export const RAIN_DURATIONS = [300, 450, 600, 750, 900, 1050, 1200] as const;
export type RainDuration = (typeof RAIN_DURATIONS)[number];
export function isRainDuration(value: unknown): value is RainDuration {
  return RAIN_DURATIONS.some((seconds) => seconds === value);
}
export const ARENA_SECONDS = { full: 8640, rain: 600 } as const;
export type ArenaPhase = {
  key: string;
  label: string;
  from: number;
  count: number;
  endsAt: number;
};
export function arenaPhase(
  mode: ArenaMode,
  startsAt: number | null,
  now: number,
  roomEndsAt?: number,
): ArenaPhase {
  if (startsAt === null)
    return { key: "lobby", label: "Waiting room", from: 0, count: 0, endsAt: 0 };
  if (now < startsAt)
    return { key: "countdown", label: "Get ready", from: 0, count: 0, endsAt: startsAt };
  if (mode === "rain") {
    const endsAt = roomEndsAt ?? startsAt + ARENA_SECONDS.rain * 1000;
    return now < endsAt
      ? { key: "rain", label: "Question Rain", from: 0, count: 1, endsAt }
      : { key: "ended", label: "Time is up", from: 0, count: 0, endsAt };
  }
  let end = startsAt;
  for (const phase of FULL_PHASES) {
    end += phase.seconds * 1000;
    if (now < end) return { ...phase, endsAt: end };
  }
  return { key: "ended", label: "Exam complete", from: 0, count: 0, endsAt: end };
}
export type ArenaQuestion = Omit<ExamQuestion, "answer" | "acceptedAnswers" | "explanation"> & {
  index: number;
};
export function publicArenaQuestion(question: ExamQuestion, index: number): ArenaQuestion {
  const {
    answer: _answer,
    acceptedAnswers: _alternatives,
    explanation: _explanation,
    ...safe
  } = question;
  return { ...safe, index };
}
export type ArenaPlayer = {
  userId: string;
  name: string;
  ready: boolean;
  correct: number;
  answered: number;
  finished: boolean;
  creditsAwarded: number;
  practiceScore?: number;
};
export type ArenaState = {
  id: string;
  mode: ArenaMode;
  solo: boolean;
  hostId: string;
  joinCode: string;
  status: string;
  startsAt: string | null;
  endsAt: string | null;
  rainDuration?: RainDuration;
  serverNow: number;
  phase: ArenaPhase;
  questions: ArenaQuestion[];
  players: ArenaPlayer[];
  answers: Record<string, string>;
  nextIndex: number;
  streak?: number;
  myId: string;
  review: Array<ExamQuestion & { picked: string }>;
  ranked: boolean;
  tournament?: {
    teamSize: TeamSize;
    teamNumber: number;
    teams: { number: number; score: number; players: string[] }[];
    chat: { id: string; text: string; time: number; name: string }[];
  };
};
export function arenaAward(mode: ArenaMode, correct: number) {
  return Math.min(mode === "rain" ? 20 : 75, Math.max(0, correct));
}
