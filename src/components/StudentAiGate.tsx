import { AI_DAILY_LIMIT } from "@/lib/ai-usage-limit";
import { useEffect, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ProFeatureGate } from "@/components/ProFeatureGate";
import { getStudentAiPreview } from "@/lib/ai-coach.functions";

export function StudentAiGate({ title, children }: { title: string; children: ReactNode }) {
  const getPreview = useServerFn(getStudentAiPreview);
  const [preview, setPreview] = useState<boolean | null>(null);
  useEffect(() => {
    let current = true;
    void getPreview()
      .then((enabled) => {
        if (current) setPreview(enabled === true);
      })
      .catch(() => {
        if (current) setPreview(false);
      });
    return () => {
      current = false;
    };
  }, [getPreview]);

  if (preview === null) return <p role="status">Checking AI access…</p>;
  if (!preview) return <ProFeatureGate title={title}>{children}</ProFeatureGate>;
  return (
    <>
      <p className="mb-4 text-sm text-muted-foreground">
        Free during the preview. Sign in to use up to {AI_DAILY_LIMIT} AI requests every 24 hours.
      </p>
      {children}
    </>
  );
}
