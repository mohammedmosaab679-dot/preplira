import { useEffect, useState } from "react";
import {
  readHistory,
  subscribeHistory,
  validStudyAttempt,
  type StudyAttempt,
} from "@/lib/study-history";
import { useAuth } from "@/hooks/use-auth";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";

export function useStudyHistory() {
  const { user, loading } = useAuth();
  const owner = user?.id ?? null;
  const [state, setState] = useState<{ owner: string | null; attempts: StudyAttempt[] }>();
  useEffect(() => {
    if (loading) return;
    let active = true;
    let remote: StudyAttempt[] = [];
    const update = () => {
      if (!active) return;
      const local = readHistory(owner ?? undefined);
      const attempts = [
        ...local,
        ...remote.filter(
          (attempt) =>
            !local.some(
              (record) =>
                record.source === attempt.source &&
                Date.parse(record.at) === Date.parse(attempt.at),
            ),
        ),
      ]
        .sort((a, b) => b.at.localeCompare(a.at))
        .slice(0, 60);
      setState({ owner, attempts });
    };
    update();
    const unsubscribe = subscribeHistory(update);
    if (owner && isSupabaseConfigured()) {
      void supabase
        .from("study_results")
        .select("id,source,items,created_at")
        .eq("user_id", owner)
        .order("created_at", { ascending: false })
        .limit(60)
        .then(({ data }) => {
          if (!data || !active) return;
          remote = data
            .map((record) => ({
              id: record.id,
              source: record.source,
              at: record.created_at,
              items: record.items as unknown as StudyAttempt["items"],
            }))
            .filter(validStudyAttempt);
          update();
        });
    }
    return () => {
      active = false;
      unsubscribe();
    };
  }, [owner, loading]);
  return !loading && state?.owner === owner ? state.attempts : [];
}
