import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { SupabaseClient } from "@supabase/supabase-js";
import { Gift } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
const DISCOUNT_MILESTONE = 5000;

export function CreditDiscountNotice({
  earned,
  showProgress = false,
}: {
  earned?: number;
  showProgress?: boolean;
}) {
  const { user } = useAuth();
  const [profile, setProfile] = useState<{ id: string; earned: number }>(),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState("");
  const total = earned ?? (profile && profile.id === user?.id ? profile.earned : 0);
  useEffect(() => {
    if (earned !== undefined || !user || !isSupabaseConfigured()) return;
    let active = true;
    void (async () => {
      const result = await (supabase as unknown as SupabaseClient)
        .from("profiles")
        .select("lifetime_credits")
        .eq("id", user.id)
        .maybeSingle();
      if (active) setProfile({ id: user.id, earned: result.data?.lifetime_credits ?? 0 });
    })().catch(() => {});
    return () => {
      active = false;
    };
  }, [earned, user]);
  if (total < DISCOUNT_MILESTONE) {
    if (!showProgress) return null;
    return (
      <section className="my-5 rounded-2xl border border-butter bg-butter/15 p-6">
        <span className="lab-eyebrow flex items-center gap-2 text-moss">
          <Gift size={16} />
          5,000-credit milestone
        </span>
        <h2 className="mt-3 font-display text-2xl">Unlock 20% off Pro</h2>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          Earn 5,000 lifetime credits to unlock the discount. Spending credits on rewards keeps your
          progress.
        </p>
        <div className="mt-3 max-w-md">
          <progress
            max={DISCOUNT_MILESTONE}
            value={total}
            aria-label="Lifetime credit progress"
            className="w-full accent-moss"
          />
          <p className="mt-1 text-xs font-medium">
            {total.toLocaleString()} / 5,000 lifetime credits
          </p>
        </div>
      </section>
    );
  }
  return (
    <section className="my-5 rounded-2xl border border-butter bg-butter/15 p-6">
      <span className="lab-eyebrow flex items-center gap-2 text-moss">
        <Gift size={16} />
        5,000-credit milestone
      </span>
      <h2 className="mt-3 font-display text-2xl">You've earned 20% off Pro.</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        Your lifetime earned credits unlock an ongoing 20% subscription discount. No credits are
        spent. Eligible new checkout applies it automatically; existing subscribers can apply it
        here.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link to="/pro" className="lab-button">
          Explore discounted Pro
        </Link>
        <button
          disabled={busy}
          className="lab-button-secondary disabled:opacity-40"
          onClick={async () => {
            setBusy(true);
            setNotice("");
            try {
              const result = await supabase.functions.invoke("apply-credit-discount", { body: {} });
              if (result.error) throw result.error;
              setNotice(
                result.data?.applied
                  ? "Your earned 20% discount is applied to Pro."
                  : result.data?.eligible
                    ? "You're eligible. Your next new Pro checkout will include the discount."
                    : result.data?.error || "Your discount could not be checked.",
              );
            } catch {
              setNotice(
                "Your discount is unlocked. The billing connection must be configured before it can be applied.",
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          {busy ? "Checking…" : "Apply earned discount"}
        </button>
      </div>
      {notice && (
        <p role="status" className="mt-3 text-xs leading-6">
          {notice}
        </p>
      )}
    </section>
  );
}
