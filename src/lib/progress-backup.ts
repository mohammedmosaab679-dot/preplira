import { progressStorageKey } from "./study-history";
import { z } from "zod";
import { validStudyAttempt, type StudyAttempt } from "./study-history";
import { LESSONS } from "./lessons";
import { ALL_EXAM_QUESTIONS } from "./exam-bank";
import { CONTEXT_WORDS, validWordReview } from "./vocabulary";
import { LAB_EVENT } from "./training";

const historyKey = "sel:study-history:v2",
  lessonKey = "sel:lessons",
  checkKey = "sel:lesson-checks:v2",
  reviewKey = "sel:revision:v1",
  wordKey = "sel:vocabulary:v1",
  bookmarkKey = "sel:bookmarks:v1",
  planKey = "sel:plan-checked",
  goalKey = "sel:goal";
const date = z
  .string()
  .max(40)
  .refine((s) => Number.isFinite(Date.parse(s)));
const history = z
  .array(z.custom<StudyAttempt>(validStudyAttempt))
  .max(60)
  .refine((list) => list.every((a) => Number.isFinite(Date.parse(a.at)) && a.items.length <= 150));
const knownLesson = z.string().refine((id) => LESSONS.some((l) => l.slug === id));
const knownQuestion = z
  .string()
  .max(150)
  .refine((id) => ALL_EXAM_QUESTIONS.some((q) => q.id === id));
const review = z.object({
  reviewedAt: date,
  dueAt: date,
  level: z.number().int().min(0).max(5),
  correct: z.boolean(),
  note: z.string().max(1000).optional(),
});
const dataSchema = z
  .object({
    [historyKey]: history.optional(),
    [lessonKey]: z.array(knownLesson).max(100).optional(),
    [checkKey]: z.record(knownLesson, z.array(z.number().int().min(0).max(1)).max(2)).optional(),
    [reviewKey]: z.record(knownQuestion, review).optional(),
    [wordKey]: z
      .record(
        z.string().refine((id) => CONTEXT_WORDS.some((w) => w.id === id)),
        z.custom<import("./vocabulary").WordReview>(validWordReview),
      )
      .optional(),
    [bookmarkKey]: z.array(knownQuestion).max(2000).optional(),
    [planKey]: z
      .array(z.string().regex(/^\d{4}-\d{2}-\d{2}:\d+$/))
      .max(5000)
      .optional(),
    [goalKey]: z
      .object({
        date: z.string().regex(/^(\d{4}-\d{2}-\d{2})?$/),
        minutes: z.union([
          z.literal(10),
          z.literal(15),
          z.literal(20),
          z.literal(30),
          z.literal(45),
          z.literal(60),
        ]),
      })
      .optional(),
  })
  .strict();
const backupSchema = z
  .object({
    app: z.literal("the-sat-english-lab"),
    version: z.literal(1),
    exportedAt: date,
    data: dataSchema,
  })
  .strict();
export type ProgressBackup = z.infer<typeof backupSchema>;
export const PROGRESS_KEYS = Object.keys(dataSchema.shape);
export function makeBackup(now = new Date(), userId?: string): ProgressBackup {
  const data: Record<string, unknown> = {};
  for (const key of PROGRESS_KEYS) {
    try {
      const raw = localStorage.getItem(key === historyKey ? progressStorageKey(key, userId) : key);
      if (raw) {
        const candidate = dataSchema.safeParse({ [key]: JSON.parse(raw) });
        if (candidate.success) Object.assign(data, candidate.data);
      }
    } catch {
      /* Keep other usable records. */
    }
  }
  return backupSchema.parse({
    app: "the-sat-english-lab",
    version: 1,
    exportedAt: now.toISOString(),
    data,
  });
}
export function parseBackup(text: string): ProgressBackup {
  if (new Blob([text]).size > 8 * 1024 * 1024)
    throw new Error("Choose a progress backup smaller than 8 MB.");
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("That file is not valid JSON. Choose an exported Lab progress backup.");
  }
  const parsed = backupSchema.safeParse(raw);
  if (!parsed.success)
    throw new Error("This is not a compatible Lab progress backup. No records have been changed.");
  return parsed.data;
}
export function backupCounts(backup: ProgressBackup) {
  return {
    sessions: backup.data[historyKey]?.length ?? 0,
    lessons: backup.data[lessonKey]?.length ?? 0,
    words: Object.keys(backup.data[wordKey] ?? {}).length,
    saved: backup.data[bookmarkKey]?.length ?? 0,
  };
}
export function mergeBackup(incoming: ProgressBackup, userId?: string) {
  // Revalidate even when a caller has retained a typed preview.
  const validated = backupSchema.parse(incoming),
    current = makeBackup(new Date(), userId);
  const merged: Record<string, unknown> = { ...validated.data, ...current.data };
  for (const key of [lessonKey, bookmarkKey, planKey] as const)
    merged[key] = [...new Set([...(validated.data[key] ?? []), ...(current.data[key] ?? [])])];
  const attempts = new Map<string, StudyAttempt>();
  for (const a of [...(validated.data[historyKey] ?? []), ...(current.data[historyKey] ?? [])])
    attempts.set(a.id, a);
  merged[historyKey] = [...attempts.values()].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 60);
  const checks: Record<string, number[]> = {};
  for (const source of [validated.data[checkKey] ?? {}, current.data[checkKey] ?? {}])
    for (const [id, values] of Object.entries(source))
      checks[id] = [...new Set([...(checks[id] ?? []), ...values])];
  merged[checkKey] = checks;
  for (const key of [reviewKey, wordKey] as const) {
    const records: Record<string, { reviewedAt: string }> = {};
    for (const source of [validated.data[key] ?? {}, current.data[key] ?? {}])
      for (const [id, value] of Object.entries(source))
        if (!records[id] || Date.parse(value.reviewedAt) >= Date.parse(records[id]!.reviewedAt))
          records[id] = value;
    merged[key] = records;
  }
  const storageKey = (key: string) => (key === historyKey ? progressStorageKey(key, userId) : key);
  const checked = dataSchema.parse(merged),
    previous = new Map(PROGRESS_KEYS.map((k) => [k, localStorage.getItem(storageKey(k))]));
  try {
    for (const [key, value] of Object.entries(checked))
      localStorage.setItem(storageKey(key), JSON.stringify(value));
  } catch {
    let restored = true;
    try {
      for (const key of PROGRESS_KEYS) localStorage.removeItem(storageKey(key));
      for (const [key, value] of previous)
        if (value !== null) localStorage.setItem(storageKey(key), value);
    } catch {
      restored = false;
    }
    throw new Error(
      restored
        ? "Your browser could not save the import. Your previous records were restored; free some storage and try again."
        : "Browser storage is unavailable. Keep both backup files and try importing in a browser with available storage.",
    );
  }
  window.dispatchEvent(new Event("sel:study-updated"));
  window.dispatchEvent(new Event(LAB_EVENT));
  return backupCounts({ ...current, data: checked });
}
