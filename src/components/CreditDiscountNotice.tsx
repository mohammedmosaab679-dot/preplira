import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import type { SupabaseClient } from "@supabase/supabase-js";
import { Gift } from "lucide-react";
import { PRO_MONTHLY_CENTS } from "../../supabase/functions/_shared/pro-price";
import { useAuth } from "@/hooks/use-auth";
import { useAccountRole } from "@/hooks/use-account-role";
import { useCreditStore } from "@/hooks/use-credit-store";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
import {
  bestCreditDiscount,
  PRO_DISCOUNT_MILESTONE,
} from "../../supabase/functions/_shared/credit-discount";
import { streakDiscount } from "@/lib/streak-rewards";

export function CreditDiscountNotice({
  earned,
  showProgress = false,
}: {
  earned?: number;
  showProgress?: boolean;
}) {
  const { user } = useAuth();
  const { role } = useAccountRole(user);
  const store = useCreditStore(role === "student" ? user?.id : undefined);
  const profile = useQuery({
    queryKey: ["pro-discount-lifetime", user?.id],
    enabled: earned === undefined && !!user && isSupabaseConfigured(),
    queryFn: async () => {
      const { data, error } = await (supabase as unknown as SupabaseClient)
        .from("profiles")
        .select("lifetime_credits")
        .eq("id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return Number(data?.lifetime_credits ?? 0);
    },
  });
  const best = useQuery({
    queryKey: ["best-streak", user?.id],
    enabled: !!user && isSupabaseConfigured(),
    retry: false,
    queryFn: async () => {
      const { data, error } = await (supabase as unknown as SupabaseClient).rpc("best_streak");
      if (error) throw error;
      return Number(data ?? 0);
    },
  });
  const streak = streakDiscount(best.data ?? 0);
  const total = earned ?? profile.data ?? 0;
  const discount = bestCreditDiscount(total, store.data?.discount);
  if (!discount && !streak && !showProgress) return null;

  return (
    <section className="my-5 rounded-2xl border border-butter bg-butter/15 p-6">
      <span className="lab-eyebrow flex items-center gap-2 text-moss">
        <Gift size={16} /> Pro discount
      </span>
      <h2 className="mt-3 font-display text-2xl">
        {discount
          ? `You've unlocked ${discount}% off Pro`
          : streak
            ? `You've unlocked ${streak}% off your first month`
            : "Unlock 50% off Pro"}
      </h2>
      {streak > 0 && (
        <p className="mt-2 text-sm text-muted-foreground">
          Streak reward: {streak}% off your first month on the monthly plan, saved for when checkout
          opens. Discounts don’t add up.
        </p>
      )}
      {discount > 0 && (
        <p className="mt-2 text-sm text-muted-foreground">
          Your best earned discount brings Pro to $
          {(Math.round((PRO_MONTHLY_CENTS * (100 - discount)) / 100) / 100).toFixed(2)} USD per
          month. Crate and lifetime discounts use the highest percentage, up to 50%. Your discount
          is saved for when checkout opens.
        </p>
      )}
      {showProgress && discount < 50 && (
        <div className="mt-3 max-w-md">
          <p className="mb-2 text-sm text-muted-foreground">
            Reach 10,000 lifetime credits or find the rare 50% reward in a{" "}
            <Link to="/credit-store" className="underline">
              Credit Store crate
            </Link>
            .
          </p>
          <progress
            max={PRO_DISCOUNT_MILESTONE}
            value={total}
            aria-label="Lifetime credit progress"
            className="w-full accent-moss"
          />
          <p className="mt-1 text-xs font-medium">
            {total.toLocaleString()} / {PRO_DISCOUNT_MILESTONE.toLocaleString()} lifetime credits
          </p>
        </div>
      )}
    </section>
  );
}
