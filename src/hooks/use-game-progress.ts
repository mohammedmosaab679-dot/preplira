import { useQueryClient } from "@tanstack/react-query";
import { creditStoreKey } from "@/hooks/use-credit-store";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { claimPracticeAttempt } from "@/lib/progress.functions";
import { questionKey, type Question } from "@/lib/question-bank";
import { CREDITS_PER_CORRECT, REWARDS } from "@/lib/rewards";

const GUEST_CREDITS_KEY = "sat-guest-credits";

function readGuestCredits(): number {
  try {
    return Number(localStorage.getItem(GUEST_CREDITS_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
}

function makeAttemptId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function useGameProgress() {
  const { user, loading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  const claim = useServerFn(claimPracticeAttempt);
  const [credits, setCredits] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    let cancelled = false;

    async function load() {
      if (!user) {
        setCredits(readGuestCredits());
        setLoading(false);
        return;
      }
      const { data: profile } = await supabase.from("profiles").select("credits").eq("id", user.id).maybeSingle();
      if (cancelled) return;
      setCredits(profile?.credits ?? 0);
      setLoading(false);
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [user, authLoading]);

  const unlocked = useMemo(() => REWARDS.filter((reward) => reward.cost <= credits).map((reward) => reward.key), [credits]);

  const awardQuestions = useCallback(
    async (questions: Question[], answers: (number | null)[]) => {
      const before = unlocked;
      const locallyCorrect = questions.reduce((sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0), 0);
      const localPoints = locallyCorrect * CREDITS_PER_CORRECT;

      if (user) {
        try {
          const result = await claim({
            data: {
              attemptId: makeAttemptId(),
              items: questions.map((question, index) => ({ key: questionKey(question), picked: answers[index] ?? -1 })),
            },
          });
          if ("error" in result) {
            return { newCredits: credits, newlyUnlocked: [] as string[], awarded: 0, error: result.error };
          }
          const newCredits = result.credits;
          setCredits(newCredits);
          if (result.awarded > 0) void queryClient.invalidateQueries({ queryKey: creditStoreKey(user.id) });
          const newlyUnlocked = REWARDS.filter((reward) => reward.cost <= newCredits && !before.includes(reward.key)).map((reward) => reward.key);
          return { newCredits, newlyUnlocked, awarded: result.awarded, error: null };
        } catch {
          return { newCredits: credits, newlyUnlocked: [] as string[], awarded: 0, error: "Credits could not be verified." };
        }
      }

      const newCredits = credits + localPoints;
      setCredits(newCredits);
      try {
        localStorage.setItem(GUEST_CREDITS_KEY, String(newCredits));
      } catch {
        // Storage unavailable — session-only guest progress.
      }
      const newlyUnlocked = REWARDS.filter((reward) => reward.cost <= newCredits && !before.includes(reward.key)).map((reward) => reward.key);
      return { newCredits, newlyUnlocked, awarded: localPoints, error: null };
    },
    [claim, credits, queryClient, unlocked, user],
  );

  return { credits, unlocked, loading, awardQuestions, isGuest: !user };
}
