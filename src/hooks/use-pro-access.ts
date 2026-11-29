import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { useAuth } from "./use-auth";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
export function useProAccess() {
  const { user, loading } = useAuth();
  const userId = user?.id;
  const [state, setState] = useState({ id: "", allowed: false, checked: false });
  useEffect(() => {
    if (!userId || !isSupabaseConfigured()) return;
    const id = userId;
    let active = true;
    let expiryTimer: ReturnType<typeof setTimeout> | undefined;
    void (async () => {
      const { data, error } = await (supabase as unknown as SupabaseClient)
        .from("pro_subscriptions")
        .select("status,current_period_end")
        .eq("user_id", id)
        .maybeSingle();
      const allowed =
        !error &&
        Boolean(
          data &&
          ["active", "trialing"].includes(data.status) &&
          data.current_period_end &&
          new Date(data.current_period_end).getTime() > Date.now(),
        );
      if (active) setState({ id, allowed, checked: true });
      if (active && allowed && data?.current_period_end) {
        const remaining = new Date(data.current_period_end).getTime() - Date.now();
        if (remaining > 0 && remaining <= 2147483647) {
          expiryTimer = setTimeout(() => {
            if (active) setState({ id, allowed: false, checked: true });
          }, remaining);
        }
      }
    })().catch(() => {
      if (active) setState({ id, allowed: false, checked: true });
    });
    return () => {
      active = false;
      clearTimeout(expiryTimer);
    };
  }, [userId]);
  return {
    allowed: Boolean(user && state.id === user.id && state.allowed),
    checking: loading || Boolean(user && (state.id !== user.id || !state.checked)),
  };
}
