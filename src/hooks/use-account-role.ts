import { useEffect, useState } from "react";
import type { User, SupabaseClient } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";

export function useAccountRole(user: User | null) {
  const userId = user?.id;
  const metadataRole = user?.user_metadata["account_type"];
  const [state, setState] = useState<{
    userId: string;
    role: "teacher" | "student" | null;
    error: string;
  }>({ userId: "", role: null, error: "" });
  const [pending, setPending] = useState(false);
  useEffect(() => {
    if (!userId || !isSupabaseConfigured()) return;
    const id = userId;
    let active = true;
    setPending(true);
    const db = supabase as unknown as SupabaseClient;
    async function load() {
      const result = await db
        .from("account_roles")
        .select("account_type")
        .eq("user_id", id)
        .maybeSingle();
      if (result.error)
        throw new Error("Account access could not be checked. Please contact the site owner.");
      let role = result.data?.account_type;
      if (!role) {
        const chosen = metadataRole === "teacher" ? "teacher" : "student";
        const claimed = await db.rpc("claim_account_type", { _account_type: chosen });
        if (claimed.error) throw claimed.error;
        role = claimed.data;
      }
      if (active)
        setState({ userId: id, role: role === "teacher" ? "teacher" : "student", error: "" });
    }
    void load()
      .catch((err) => {
        if (active)
          setState({
            userId: id,
            role: null,
            error: err instanceof Error ? err.message : "Could not check account access.",
          });
      })
      .finally(() => {
        if (active) setPending(false);
      });
    return () => {
      active = false;
    };
  }, [userId, metadataRole]);
  return {
    role: user && state.userId === user.id ? state.role : null,
    roleError: user && state.userId === user.id ? state.error : "",
    roleLoading: Boolean(user) && (pending || state.userId !== user?.id),
  };
}
