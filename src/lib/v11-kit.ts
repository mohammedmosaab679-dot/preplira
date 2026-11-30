import type { Difficulty, ExamFigure } from "./exam-bank";
import type { FamilyDraft, FamilyRandom, ShapeFamily } from "./sat-style-math-families";

/** Helpers for the v11 Math families. `ok` checks each answer forward against the prompt. */
export type CheckedDraft = FamilyDraft & { ok: boolean };
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
export const frac = (n: number, d: number) => {
  const k = gcd(n, d);
  return d / k === 1 ? `${n / k}` : `${n / k}/${d / k}`;
};
export const sg = (n: number) => (n < 0 ? `− ${-n}` : `+ ${n}`);
export const co = (n: number) => (n === 1 ? "" : n === -1 ? "−" : n < 0 ? `−${-n}` : `${n}`);
export const num = (n: number) => (n < 0 ? `−${-n}` : `${n}`);
export const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const LEVEL: Record<"f" | "s" | "a", Difficulty> = {
  f: "foundation",
  s: "standard",
  a: "advanced",
};
export const F = (
  id: string,
  domain: 0 | 1 | 2 | 3,
  level: "f" | "s" | "a",
  make: (r: FamilyRandom) => CheckedDraft,
): ShapeFamily => ({ id: `v11-${id}`, domain, difficulty: LEVEL[level], make });
export const Q = (
  prompt: string,
  answer: number | string,
  wrong: (number | string)[],
  explanation: string,
  ok: boolean,
  figure?: ExamFigure,
): CheckedDraft => ({
  prompt,
  answer,
  wrong,
  explanation,
  ok,
  ...(figure ? { figure } : {}),
});
type Row = [string, ...(string | number)[]];
export const table = (title: string, columns: string[], ...rows: Row[]): ExamFigure => ({
  kind: "table",
  title,
  columns,
  rows: rows.map(([label, ...values]) => ({ label, values })),
});
export const bars = (title: string, ...entries: [string, number][]): ExamFigure => ({
  kind: "bars",
  title,
  bars: entries.map(([label, value]) => ({ label, value })),
});
