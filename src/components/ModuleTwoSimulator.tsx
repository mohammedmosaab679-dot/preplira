import { useState } from "react";
import { ArrowRight, Flame, Mountain } from "lucide-react";
import { ProFeatureGate } from "./ProFeatureGate";
import { STAGES, type ExamState } from "@/lib/exam-engine";
import {
  createModuleTwoDrill,
  familyOf,
  randomDrillPaper,
  type DrillLevel,
} from "@/lib/module-two-drill";

const SECTIONS = [
  { section: "rw", title: "Reading and Writing", stage: 1 },
  { section: "math", title: "Math", stage: 4 },
] as const;

const LEVELS: { level: DrillLevel; name: string; aim: string; blurb: string }[] = [
  {
    level: "hard",
    name: "Hard Module 2",
    aim: "650+",
    blurb:
      "On the real SAT, a strong Module 1 sends you to a harder Module 2, and that module decides a top score. Train on it directly: one full, timed hard Module 2, with review afterwards.",
  },
  {
    level: "extreme",
    name: "Extreme Module 2",
    aim: "750+",
    blurb:
      "For students aiming above 750. The same timing, built from the hardest questions in each skill, tougher than the real module on purpose.",
  },
];

/** Pro: practise only the harder Module 2, the part that separates high scores. */
const RECENT_KEY = "preplira.module-two.recent";
const readRecent = (): string[] => {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
    return Array.isArray(list) ? list.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
};

export function ModuleTwoSimulator({ onStart }: { onStart: (exam: ExamState) => void }) {
  const [building, setBuilding] = useState<string | null>(null);
  // Build after the screen shows "Building…", so the wait is visible. Remember which question
  // types were used, so the next drill starts with ones the student has not just seen.
  const begin = (section: "rw" | "math", level: "hard" | "extreme") => {
    setBuilding(`${level}-${section}`);
    setTimeout(() => {
      const recent = readRecent();
      const exam = createModuleTwoDrill(
        section,
        randomDrillPaper(section),
        Date.now(),
        level,
        new Set(recent),
      );
      try {
        const used = (exam.modules[exam.stage] ?? []).map(familyOf);
        localStorage.setItem(RECENT_KEY, JSON.stringify([...used, ...recent].slice(0, 120)));
      } catch {
        // Private mode: variety still works within one drill.
      }
      setBuilding(null);
      onStart(exam);
    }, 30);
  };
  return (
    <section id="module-two" className="lab-card mb-6 scroll-mt-28 p-6">
      <span className="lab-eyebrow text-tomato">Pro · For high scorers</span>
      <h2 className="mt-2 flex items-center gap-2 font-display text-2xl">
        <Mountain size={22} className="text-tomato" aria-hidden="true" />
        Module 2 simulators
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
        Timed, one subject at a time. You get accuracy and a skill report rather than a 200–800
        score, because one module is not a whole section.
      </p>
      <ProFeatureGate
        title="Train for the hard Module 2."
        description="Pro gives you full, timed Module 2 drills in Reading and Writing and in Math, as many as you like, with review."
      >
        <div className="mt-5 space-y-6">
          {LEVELS.map((level) => (
            <div key={level.level}>
              <h3 className="flex items-center gap-2 text-base font-semibold">
                {level.level === "extreme" && (
                  <Flame size={16} className="text-tomato" aria-hidden="true" />
                )}
                {level.name} · {level.aim}
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
                {level.blurb}
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {SECTIONS.map((option) => {
                  const stage = STAGES[option.stage]!;
                  return (
                    <button
                      key={option.section}
                      className="rounded-2xl border border-line p-5 text-left transition-colors hover:border-tomato"
                      disabled={building !== null}
                      onClick={() => begin(option.section, level.level)}
                    >
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        {level.aim} {option.section === "rw" ? "English" : "Math"}
                      </span>
                      <strong className="mt-1 block text-lg">
                        {option.title} · {level.name.toLowerCase()}
                      </strong>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {stage.count} questions · {stage.seconds / 60} minutes
                      </span>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-tomato">
                        {building === `${level.level}-${option.section}` ? (
                          "Building your module…"
                        ) : (
                          <>
                            Start <ArrowRight size={14} />
                          </>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </ProFeatureGate>
    </section>
  );
}
