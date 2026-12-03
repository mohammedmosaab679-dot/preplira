import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useAuth } from "@/hooks/use-auth";
import { getAiUsage, type AiUsage } from "@/lib/ai-coach.functions";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const resetDay = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/** The sentence shown in the tooltip, e.g. "Free plan: 100% of this month's AI left. Resets Jan 1." */
export function usageSummary(usage: AiUsage) {
  const left = usageLeft(usage);
  const plan = usage.plan === "pro" ? "Pro plan" : "Free plan";
  const period = usage.plan === "pro" ? "this billing month's" : "this month's";
  const reset = usage.nextAvailableAt ? ` Resets ${resetDay(usage.nextAvailableAt)}.` : "";
  const scope = usage.plan === "pro" ? " Shared across all AI tools." : "";
  return `${plan}: ${left}% of ${period} AI left.${reset} Longer chats use more.${scope}`;
}

export const usageLeft = (usage: AiUsage) =>
  Math.round((100 * Math.max(0, usage.limit - usage.used)) / Math.max(1, usage.limit));

function Ring({ fraction }: { fraction: number }) {
  const radius = 8;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="-rotate-90">
      <circle cx="10" cy="10" r={radius} fill="none" strokeWidth="3" className="stroke-line" />
      <circle
        cx="10"
        cy="10"
        r={radius}
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-foreground/70 transition-[stroke-dashoffset]"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - fraction)}
      />
    </svg>
  );
}

export function AiUsageMeter({
  refreshKey,
  className,
}: {
  refreshKey?: string | number | boolean;
  className?: string;
}) {
  const { user } = useAuth();
  const load = useServerFn(getAiUsage);
  const [usage, setUsage] = useState<AiUsage | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const id = user?.id;
  useEffect(() => {
    if (!id) return;
    let active = true;
    void load()
      .then((result) => {
        if (active) {
          setUsage(result);
          setFailed(false);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [id, load, refreshKey]);

  if (!id) return null;
  const left = usage ? usageLeft(usage) : null;
  const summary = failed
    ? "AI usage could not load."
    : usage
      ? usageSummary(usage)
      : "Loading AI usage…";
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip open={open} onOpenChange={setOpen}>
        <TooltipTrigger asChild>
          <button
            type="button"
            aria-label={summary}
            onClick={() => setOpen((value) => !value)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-sm font-medium tabular-nums",
              className,
            )}
          >
            <Ring fraction={left === null ? 1 : left / 100} />
            {failed ? "—" : left === null ? "…" : `${left}%`}
          </button>
        </TooltipTrigger>
        <TooltipContent
          side="bottom"
          className="max-w-xs rounded-2xl bg-foreground px-4 py-3 text-sm leading-6 text-background"
        >
          {summary}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
