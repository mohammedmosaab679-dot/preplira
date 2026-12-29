import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { actTopicOf } from "@/lib/act-topics";
import type { TrackQuestion } from "@/lib/track-questions";
import { aiProfileOfArea, type AiExam } from "./profile";
import { focusedPassage, promptText } from "./question-text";
import { missedQuestion, type MissedQuestion } from "./schemas";

/**
 * What a finished ACT, AP or EST set leaves for the AI tools: results by skill and the questions
 * missed. It is kept on this browser and, when the student is signed in, in their own account.
 */
export type SetRecord = {
  id: string;
  exam: AiExam;
  subject: string;
  area: string;
  areaLabel: string;
  correct: number;
  total: number;
  seconds: number;
  at: string;
  skills: { skill: string; correct: number; total: number }[];
  missed: MissedQuestion[];
};

const recordSchema = z.object({
  id: z.string().min(1).max(60),
  exam: z.enum(["act", "ap", "est"]),
  subject: z.string().max(60),
  area: z.string().max(120),
  areaLabel: z.string().max(160),
  correct: z.number().int().min(0),
  total: z.number().int().min(1),
  seconds: z.number().int().min(0),
  at: z.string(),
  skills: z.array(
    z.object({ skill: z.string(), correct: z.number().int(), total: z.number().int() }),
  ),
  missed: z.array(missedQuestion),
});

const MAX_LOCAL = 30;
const MAX_MISSED = 15;
const keyFor = (userId?: string) => `preplira:set-records:${userId ?? "guest"}`;

export function buildRecord(input: {
  id: string;
  exam: AiExam;
  area: string;
  areaLabel: string;
  questions: readonly TrackQuestion[];
  picks: Readonly<Record<string, number>>;
  seconds: number;
  at: string;
}): SetRecord | null {
  const profile = aiProfileOfArea(input.exam, input.area);
  if (!profile || !input.questions.length) return null;
  const skillOf = (question: TrackQuestion) =>
    (input.exam === "act"
      ? actTopicOf(profile.id as Parameters<typeof actTopicOf>[0], question.skill)
      : question.skill
    ).slice(0, 80);
  const skills = new Map<string, { skill: string; correct: number; total: number }>();
  const missed: MissedQuestion[] = [];
  let correct = 0;
  for (const question of input.questions) {
    const skill = skillOf(question);
    const picked = input.picks[question.id];
    const right = picked === question.answer;
    const row = skills.get(skill) ?? { skill, correct: 0, total: 0 };
    row.total++;
    if (right) {
      row.correct++;
      correct++;
    }
    skills.set(skill, row);
    if (right || missed.length >= MAX_MISSED) continue;
    const item = missedQuestion.safeParse({
      skill,
      passage: focusedPassage(question, 3000),
      question: promptText(question).slice(0, 1500),
      choices: question.choices.map((choice) => choice.slice(0, 600)),
      picked: picked ?? -1,
      answer: question.answer,
    });
    if (item.success) missed.push(item.data);
  }
  return {
    id: input.id,
    exam: input.exam,
    subject: profile.id,
    area: input.area,
    areaLabel: input.areaLabel,
    correct,
    total: input.questions.length,
    seconds: input.seconds,
    at: input.at,
    skills: [...skills.values()],
    missed,
  };
}

export function readLocalRecords(userId?: string): SetRecord[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(keyFor(userId)) ?? "[]");
    return (Array.isArray(raw) ? raw : []).flatMap((item: unknown) => {
      const parsed = recordSchema.safeParse(item);
      return parsed.success ? [parsed.data] : [];
    });
  } catch {
    return [];
  }
}

function writeLocal(record: SetRecord, userId?: string) {
  const list = [...readLocalRecords(userId).filter((item) => item.id !== record.id), record];
  // Passages are long: when storage is full, keep fewer sets instead of none.
  for (const keep of [MAX_LOCAL, 10, 1])
    try {
      localStorage.setItem(keyFor(userId), JSON.stringify(list.slice(-keep)));
      return;
    } catch {
      /* Try again with fewer sets. */
    }
}

type ResultRow = {
  id: string;
  exam: string;
  subject: string;
  area: string;
  area_label: string;
  correct: number;
  total: number;
  seconds: number;
  items: unknown;
  created_at: string;
};
/** track_results is newer than the generated database types. */
type ResultsTable = {
  upsert(
    row: Record<string, unknown>,
    options: { onConflict: string; ignoreDuplicates: boolean },
  ): PromiseLike<{ error: unknown }>;
  select(columns: string): {
    eq(
      column: string,
      value: string,
    ): {
      order(
        column: string,
        options: { ascending: boolean },
      ): { limit(count: number): PromiseLike<{ data: ResultRow[] | null; error: unknown }> };
    };
  };
  delete(): {
    eq(
      column: string,
      value: string,
    ): { eq(column: string, value: string): PromiseLike<{ error: unknown }> };
  };
};
const table = () =>
  (supabase as unknown as { from(name: string): ResultsTable }).from("track_results");

export async function saveRecord(record: SetRecord, userId?: string) {
  writeLocal(record, userId);
  if (!userId) return;
  try {
    // The set's own id is the row id, so a retry never counts a set twice.
    await table().upsert(
      {
        id: record.id,
        user_id: userId,
        exam: record.exam,
        subject: record.subject,
        area: record.area.slice(0, 120),
        area_label: record.areaLabel.slice(0, 160),
        correct: record.correct,
        total: record.total,
        seconds: record.seconds,
        items: { skills: record.skills, missed: record.missed },
        created_at: record.at,
      },
      { onConflict: "id", ignoreDuplicates: true },
    );
  } catch {
    /* Offline: this browser still has the set. */
  }
}

/** This browser's sets and the account's sets, newest first, each once. */
export async function loadRecords(exam: AiExam, userId?: string): Promise<SetRecord[]> {
  const found = new Map(
    readLocalRecords(userId)
      .filter((record) => record.exam === exam)
      .map((record) => [record.id, record]),
  );
  if (userId)
    try {
      const { data } = await table()
        .select("id,exam,subject,area,area_label,correct,total,seconds,items,created_at")
        .eq("exam", exam)
        .order("created_at", { ascending: false })
        .limit(60);
      for (const row of data ?? []) {
        const { area_label, created_at, items, ...rest } = row;
        const parsed = recordSchema.safeParse({
          ...rest,
          areaLabel: area_label,
          at: created_at,
          ...(items as object),
        });
        if (parsed.success) found.set(parsed.data.id, parsed.data);
      }
    } catch {
      /* The account could not be reached: show this browser's sets. */
    }
  return [...found.values()].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}

/** Clears one exam here and in the account. Returns false when the account still has the rows. */
export async function clearRecords(exam: AiExam, userId?: string) {
  if (userId) {
    try {
      const { error } = await table().delete().eq("user_id", userId).eq("exam", exam);
      if (error) return false;
    } catch {
      return false;
    }
  }
  try {
    localStorage.setItem(
      keyFor(userId),
      JSON.stringify(readLocalRecords(userId).filter((record) => record.exam !== exam)),
    );
  } catch {
    /* Nothing to clear. */
  }
  return true;
}

/** Results by skill for the study plan: at most 12, the skills with the most misses first. */
export function skillTotals(records: readonly SetRecord[]) {
  const totals = new Map<string, { skill: string; correct: number; total: number }>();
  for (const { skills } of records)
    for (const item of skills) {
      const row = totals.get(item.skill) ?? { skill: item.skill, correct: 0, total: 0 };
      row.correct += item.correct;
      row.total += item.total;
      totals.set(item.skill, row);
    }
  return [...totals.values()]
    .sort((a, b) => b.total - b.correct - (a.total - a.correct) || b.total - a.total)
    .slice(0, 12);
}
