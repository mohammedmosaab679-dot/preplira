import { creditStoreKey } from "@/hooks/use-credit-store";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Flame } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { supabase } from "@/integrations/supabase/client";

export function LoginStreak({ userId }: { userId: string }) {
  const queryClient = useQueryClient();
  const { data, isError, refetch, isFetching } = useQuery({
    queryKey: ["student-check-in", userId],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("check_in_student").single();
      if (error?.code === "PGRST202") return null;
      if (error) throw error;
      if (data.credits_awarded > 0)
        void queryClient.invalidateQueries({ queryKey: creditStoreKey(userId) });
      return data;
    },
    staleTime: 60_000,
    refetchInterval: 300_000,
    retry: false,
  });
  if (data === null) return null;
  const days = data?.streak_days;
  const label = days === undefined ? "Login streak" : `${days}-day login streak`;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="lab-account-link inline-flex min-w-9 items-center justify-center gap-1"
          aria-label={label}
          title={label}
        >
          <Flame size={17} className="shrink-0 text-tomato" aria-hidden="true" />
          <span aria-hidden="true">{days ?? "–"}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 space-y-3 border-line bg-paper text-ink">
        <h2 className="font-display text-xl">{label}</h2>
        {data && (
          <p className="text-sm font-medium">+{data.credits_awarded} credits earned today</p>
        )}
        {isError && !isFetching && (
          <button
            type="button"
            className="text-sm font-medium underline"
            onClick={() => void refetch()}
          >
            Retry check-in
          </button>
        )}
        <ul className="space-y-1 text-sm text-muted-foreground">
          <li>5 credits every day</li>
          <li>10 bonus credits every 7 consecutive days</li>
          <li>25 bonus credits every 30 consecutive days</li>
          <li>Pro: miss a day and keep your streak, twice a month</li>
          <li>First month of Pro: 10% off at 50 days, 25% at 75, 50% at 100</li>
        </ul>
        <p className="text-xs text-muted-foreground">Each new day starts at midnight Cairo time.</p>
      </PopoverContent>
    </Popover>
  );
}
