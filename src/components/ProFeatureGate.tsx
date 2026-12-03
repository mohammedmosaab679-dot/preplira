import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { LockKeyhole, ArrowUpRight } from "lucide-react";
import { useProAccess } from "@/hooks/use-pro-access";
export function ProFeatureGate({
  title,
  description,
  children,
}: {
  title: string;
  /** What this tool does for the student; each tool explains itself rather than a generic pitch. */
  description?: string;
  children: ReactNode;
}) {
  const { allowed, checking } = useProAccess();
  if (checking)
    return <p className="py-6 text-sm text-muted-foreground">Checking your membership…</p>;
  if (allowed) return <>{children}</>;
  return (
    <div className="teacher-panel my-5 bg-butter/10">
      <span className="lab-eyebrow flex items-center gap-2 text-tomato">
        <LockKeyhole size={14} />
        Pro membership
      </span>
      <h2 className="mt-3 font-display text-2xl">{title}</h2>
      <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
        {description ??
          "Unlock adaptive Preplira exams, your personal PDF shelf, and student AI coaching with Pro. Teacher accounts keep their Hub assistant free."}
      </p>
      <Link to="/pro" className="lab-button mt-5">
        Explore Pro · $9.99/month
        <ArrowUpRight size={15} />
      </Link>
    </div>
  );
}
