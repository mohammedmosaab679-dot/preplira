import { ArrowRight, Mountain } from "lucide-react";
import { ProFeatureGate } from "./ProFeatureGate";
import { STAGES, type ExamState } from "@/lib/exam-engine";
import { createModuleTwoDrill, randomDrillPaper } from "@/lib/module-two-drill";

const OPTIONS = [
  { section: "rw", title: "Reading and Writing", stage: 1, aim: "750+ English" },
  { section: "math", title: "Math", stage: 4, aim: "700+ Math" },
] as const;

/** Pro: practise only the harder Module 2, the part that separates 700+ scores. */
export function ModuleTwoSimulator({ onStart }: { onStart: (exam: ExamState) => void }) {
  return (
    <section id="module-two" className="lab-card mb-6 scroll-mt-28 p-6">
      <span className="lab-eyebrow text-tomato">Pro · For high scorers</span>
      <h2 className="mt-2 flex items-center gap-2 font-display text-2xl">
        <Mountain size={22} className="text-tomato" aria-hidden="true" />
        Hard Module 2 simulator
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
        On the real SAT, a strong Module 1 sends you to a harder Module 2, and that module decides a
        top score. Train on it directly: one full, timed hard Module 2, with review afterwards. You
        get accuracy and a skill report rather than a 200–800 score, because one module is not a
        whole section.
      </p>
      <ProFeatureGate
        title="Train for the hard Module 2."
        description="Pro gives you full, timed hard Module 2 drills in Reading and Writing and in Math, as many as you like, with review."
      >
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {OPTIONS.map((option) => {
            const stage = STAGES[option.stage]!;
            return (
              <button
                key={option.section}
                className="rounded-2xl border border-line p-5 text-left transition-colors hover:border-tomato"
                onClick={() =>
                  onStart(createModuleTwoDrill(option.section, randomDrillPaper(option.section)))
                }
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {option.aim}
                </span>
                <strong className="mt-1 block text-lg">{option.title} · hard Module 2</strong>
                <span className="mt-1 block text-xs text-muted-foreground">
                  {stage.count} questions · {stage.seconds / 60} minutes
                </span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-tomato">
                  Start <ArrowRight size={14} />
                </span>
              </button>
            );
          })}
        </div>
      </ProFeatureGate>
    </section>
  );
}
