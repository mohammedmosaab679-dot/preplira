import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useAuth } from "@/hooks/use-auth";
import { getAiUsage, type AiUsage } from "@/lib/ai-coach.functions";

const tools: Record<string, string> = {
  chat: "Chatbot",
  "question-assistant": "Question Assistant",
  "mistake-lab": "Mistake Lab",
  "review-plan": "Study Plan",
  "diagnostic-analysis": "Diagnostic",
  "teacher-assistant": "Teacher Assistant",
};

export function AiUsageMeter({ refreshKey }: { refreshKey?: string | number | boolean }) {
  const { user } = useAuth();
  const load = useServerFn(getAiUsage);
  const [usage, setUsage] = useState<AiUsage | null>(null);
  const [failed, setFailed] = useState(false);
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
  return (
    <section className="rounded-xl border border-line bg-card p-4 text-sm" aria-label="AI usage">
      <div className="flex items-center justify-between gap-4">
        <strong>AI usage</strong>
        {usage && (
          <span className="font-mono">
            {usage.used} / {usage.limit} used
          </span>
        )}
      </div>
      {failed ? (
        <p className="mt-2 text-muted-foreground">Usage could not load.</p>
      ) : usage ? (
        <>
          <progress
            className="mt-2 block h-2 w-full accent-moss"
            aria-label="AI requests used"
            value={Math.min(usage.used, usage.limit)}
            max={usage.limit}
          />
          <p className="mt-2 text-xs text-muted-foreground">
            {usage.limit} requests per billing month, shared across student Pro AI tools. A photo
            question counts as one request.
          </p>
          {Object.keys(usage.byTool).length > 0 && (
            <p className="mt-1 text-xs text-muted-foreground">
              {Object.entries(usage.byTool)
                .map(([tool, value]) => `${tools[tool] ?? "Other AI tools"} · ${value}`)
                .join("  /  ")}
            </p>
          )}
          {usage.nextAvailableAt && usage.used >= usage.limit && (
            <p className="mt-1 text-xs">
              Allowance resets {new Date(usage.nextAvailableAt).toLocaleString()}.
            </p>
          )}
        </>
      ) : (
        <p className="mt-2 text-muted-foreground">Loading usage…</p>
      )}
    </section>
  );
}
