import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useProAccess } from "@/hooks/use-pro-access";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

export function ComplimentaryTrialNotice() {
  const { user } = useAuth();
  const { allowed } = useProAccess();
  const userId = user?.id;
  const [notice, setNotice] = useState<{ userId: string; expires: string; key: string }>();

  useEffect(() => {
    if (!userId || !allowed) return;
    let cancelled = false;
    // Fetch fresh administrator-owned metadata, including grants made after sign-in.
    void supabase.auth
      .getUser()
      .then(({ data, error }) => {
        if (cancelled || error || data.user?.id !== userId) return;
        const trial = data.user.app_metadata["preplira_complimentary_trial"];
        const expires = typeof trial?.expires_at === "string" ? trial.expires_at : "";
        const started = typeof trial?.started_at === "string" ? trial.started_at : "";
        if (
          !Number.isFinite(Date.parse(expires)) ||
          Date.parse(expires) <= Date.now() ||
          Date.parse(expires) - Date.parse(started) !== 7 * 86400000
        )
          return;
        const key = `preplira-trial-notice:${userId}:${expires}`;
        try {
          if (localStorage.getItem(key)) return;
        } catch {
          /* Storage may be unavailable. */
        }
        setNotice({ userId, expires, key });
      })
      .catch(() => {
        /* A failed notice check must not interrupt practice. */
      });
    return () => {
      cancelled = true;
    };
  }, [userId, allowed]);

  function dismiss() {
    if (notice) {
      try {
        localStorage.setItem(notice.key, "seen");
      } catch {
        /* Dismiss for this visit. */
      }
    }
    setNotice(undefined);
  }

  return (
    <Dialog
      open={Boolean(notice && notice.userId === userId && allowed)}
      onOpenChange={(open) => {
        if (!open) dismiss();
      }}
    >
      <DialogContent className="max-w-md border-tomato/40 bg-paper text-ink">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            You’ve claimed 7 days of free VIP access!
          </DialogTitle>
          <DialogDescription className="pt-3 text-base leading-relaxed text-ink/80">
            Enjoy complimentary Pro access until{" "}
            {notice ? new Date(notice.expires).toLocaleString() : ""}. Your access ends
            automatically. There is no checkout, payment, or automatic renewal. You won’t be charged
            when the seven days end.
          </DialogDescription>
        </DialogHeader>
        <button
          onClick={dismiss}
          className="mt-3 rounded-full bg-tomato px-6 py-3 font-semibold text-paper"
        >
          Start exploring Pro
        </button>
      </DialogContent>
    </Dialog>
  );
}
