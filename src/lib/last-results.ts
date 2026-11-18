import { progressStorageKey, recordAttempt } from "./study-history";
import type { Question } from "./question-bank";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";

export type SavedResult = {
  source: string;
  at: string;
  items: { skill: string; question: string; picked: string; correct: string; ok: boolean }[];
};

const KEY = "sat:last-results";

function buildResult(
  source: string,
  questions: Question[],
  answers: (number | null)[],
): SavedResult {
  return {
    source,
    at: new Date().toISOString(),
    items: questions.map((q, i) => {
      const picked = answers[i];
      return {
        skill: q.skill,
        question:
          q.question.length > 200
            ? q.passage.slice(0, 200)
            : `${q.passage.slice(0, 140)} — ${q.question}`,
        picked: picked == null ? "(skipped)" : q.options[picked]!.text,
        correct: q.options[q.answer]!.text,
        ok: picked === q.answer,
      };
    }),
  };
}

function saveLocal(data: SavedResult, userId?: string) {
  try {
    localStorage.setItem(progressStorageKey(KEY, userId), JSON.stringify(data));
  } catch {
    // Local storage can be unavailable in strict/private browser modes.
  }
}

function loadLocal(userId?: string): SavedResult | null {
  try {
    const raw = localStorage.getItem(progressStorageKey(KEY, userId));
    return raw ? (JSON.parse(raw) as SavedResult) : null;
  } catch {
    return null;
  }
}

export async function saveResults(
  source: string,
  questions: Question[],
  answers: (number | null)[],
) {
  const data = buildResult(source, questions, answers);
  const auth = isSupabaseConfigured() ? (await supabase.auth.getUser()).data : null;
  const user = auth?.user;
  saveLocal(data, user?.id);
  const attempt = recordAttempt(
    {
      ...data,
      id: `${source}:${data.at}`,
      items: data.items.map((item, i) => ({
        ...item,
        detail: questions[i]!,
        answerIndex: answers[i] ?? null,
      })),
    },
    user?.id,
  );
  if (!user) return data;
  await supabase.from("study_results").insert({
    user_id: user.id,
    source: data.source,
    created_at: data.at,
    items: JSON.parse(JSON.stringify(attempt.items)),
  });
  return data;
}

export async function loadResults(): Promise<SavedResult | null> {
  if (!isSupabaseConfigured()) return loadLocal();
  const { data: auth } = await supabase.auth.getUser();
  const user = auth.user;
  if (user) {
    const { data } = await supabase
      .from("study_results")
      .select("source, items, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (data) {
      return {
        source: data.source,
        at: data.created_at,
        items: data.items as SavedResult["items"],
      };
    }
  }
  return loadLocal(user?.id);
}
