import { createFileRoute, redirect } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/tips")({
  beforeLoad: () => {
    throw redirect({ to: "/learn", search: { view: "resources", resource: "strategies" } });
  },
  component: Strategies,
  head: () => ({ meta: [{ title: "SAT strategies | Preplira" }] }),
});
export function Strategies({ embedded = false }: { embedded?: boolean } = {}) {
  return (
    <PageShell embedded={embedded} kicker="Preplira" title="SAT strategies">
      <section id="tips" className="py-2">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Tips that raise your score
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
            07 / tips
          </span>
        </div>
        <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col justify-between rounded-[min(4vw,24px)] bg-tomato p-8 text-tomato-ink">
            <p className="font-display text-2xl leading-snug font-semibold text-balance md:text-3xl">
              Name the skill. Find the evidence. Explain your choice.
            </p>
            <p className="mt-4 leading-relaxed">
              Identify what the question tests, then use the passage or a specific grammar rule to
              justify your answer. Eliminate choices you cannot prove.
            </p>
            <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.15em] opacity-80">
              Your solving routine
            </div>
          </div>
          <div className="grid gap-4">
            <div className="rounded-[min(4vw,24px)] bg-paper p-6 outline-1 -outline-offset-1 outline-ink/5">
              <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-moss">
                Tip 02
              </div>
              <p className="mt-2 text-pretty">
                Never pick the first answer that sounds smart. The test rewards the one the text
                supports.
              </p>
            </div>
            <div className="rounded-[min(4vw,24px)] bg-paper p-6 outline-1 -outline-offset-1 outline-ink/5">
              <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-tomato">
                Tip 03
              </div>
              <p className="mt-2 text-pretty">
                Drill boundaries until commas, semicolons, and dashes become reflex.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
