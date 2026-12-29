import type { ReactNode } from "react";
import type { AiExam, AiProfile } from "@/lib/exam-ai/profile";
import type { BankItem } from "@/lib/track-bank";

export type ToolProps = {
  exam: AiExam;
  profile: AiProfile;
  userId: string;
  /** Call after each AI request, so the allowance ring updates. */
  onUsed: () => void;
  loadBank: (subject: string) => Promise<BankItem[]>;
};

export const primaryButton =
  "inline-flex w-fit items-center gap-2 rounded-full bg-tomato px-6 py-3 text-sm font-semibold text-tomato-ink transition-opacity hover:opacity-90 disabled:opacity-40";
export const quietButton =
  "inline-flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold transition-colors hover:border-tomato hover:text-tomato disabled:opacity-40";

export function ToolCard({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section className="track-card grid gap-5 p-6 md:p-8">
      <div>
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
        <p className="mt-2 max-w-[62ch] text-sm leading-6 text-muted-foreground">{intro}</p>
      </div>
      {children}
    </section>
  );
}

export function ErrorNote({ children }: { children: ReactNode }) {
  return children ? (
    <p role="alert" className="text-sm text-track-wrong">
      {children}
    </p>
  ) : null;
}

/** Runs one AI request and turns every failure into a sentence the student can act on. */
export async function runAi<T extends object>(
  request: () => Promise<T | { error: string }>,
  fallback: string,
): Promise<T | string> {
  try {
    const result = await request();
    return "error" in result ? String(result.error) : (result as T);
  } catch {
    return fallback;
  }
}
