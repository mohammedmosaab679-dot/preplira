import { useQuery } from "@tanstack/react-query";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import type { ChristmasQuestionResult, ChristmasQuestionStatus } from "@/lib/christmas";

export const christmasQuestionKey = (userId?: string) => ["christmas-question", userId] as const;
const db = supabase as unknown as SupabaseClient;

export function useChristmasQuestion(userId?: string) {
  return useQuery({
    queryKey: christmasQuestionKey(userId),
    enabled: Boolean(userId),
    retry: false,
    staleTime: 30_000,
    queryFn: async () => {
      const { data, error } = await db.rpc("christmas_question_status");
      if (error) throw error;
      return data as ChristmasQuestionStatus;
    },
  });
}

/** One try a day; the server grades it and returns the key only after the answer is saved. */
export async function answerChristmasQuestion(choice: number) {
  const { data, error } = await db.rpc("answer_christmas_question", { _choice: choice });
  if (error) throw error;
  return data as ChristmasQuestionResult;
}
