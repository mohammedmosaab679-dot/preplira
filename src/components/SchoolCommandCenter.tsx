import { useState } from "react";
import { Download, Upload, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { ALL_EXAM_QUESTIONS } from "@/lib/exam-bank";
import { LESSON_FOR_SKILL } from "@/lib/training";
import {
  parseCohortCSV,
  practiceOutlook,
  safeCSVCell,
  schoolInsights,
  type CohortRow,
} from "@/lib/school-insights";

function download(text: string, name: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" })),
    link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function SchoolCommandCenter() {
  const [rows, setRows] = useState<CohortRow[]>([]),
    [cohort, setCohort] = useState("All cohorts"),
    [message, setMessage] = useState("");
  const filtered = rows.filter((r) => cohort === "All cohorts" || r.cohort === cohort),
    insight = schoolInsights(filtered),
    outlook = practiceOutlook(filtered);
  return (
    <details className="lab-resource-section mb-6">
      <summary>
        <span>
          <strong>School & cohort command center</strong>
          <span>Import real results, find teaching priorities, and plan the next lesson.</span>
        </span>
        <span aria-hidden="true">+</span>
      </summary>
      <div className="lab-resource-content">
        <div className="flex items-center gap-3">
          <Users size={23} className="text-tomato" />
          <h2 className="font-display text-2xl">Teach from the evidence.</h2>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
          Bring a school or tutoring cohort’s aggregate practice results. Student labels can be
          anonymous. The file is analyzed in this browser, stays in memory, and is cleared when you
          leave; it is not sent to the server.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <label className="lab-button cursor-pointer">
            <Upload size={14} /> Import cohort CSV
            <input
              className="sr-only"
              type="file"
              accept=".csv,text/csv"
              aria-label="Import cohort CSV"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file) return;
                try {
                  if (file.size > 250000) throw new Error("Choose a file under 250 KB.");
                  setRows(parseCohortCSV(await file.text()));
                  setCohort("All cohorts");
                  setMessage("Results imported. Metrics below use only this file.");
                } catch (err) {
                  setMessage(err instanceof Error ? err.message : "Could not read that CSV.");
                }
              }}
            />
          </label>
          <button
            className="lab-button-secondary"
            onClick={() =>
              download(
                "Student,Cohort,Skill,Correct,Total,Seconds\nStudent A,Autumn group,Standard English,7,10,650\nStudent B,Autumn group,Transitions,4,8,570\n",
                "sat-lab-cohort-template.csv",
              )
            }
          >
            <Download size={14} /> Example CSV template
          </button>
        </div>
        <p className="mt-3 text-[11px] leading-6 text-muted-foreground">
          The downloadable template contains clearly labeled example students; no example results
          are inserted into your dashboard.
        </p>
        {message && (
          <p role="status" className="mt-4 rounded-xl bg-butter/15 p-4 text-xs leading-6">
            {message}
          </p>
        )}
        {rows.length > 0 && (
          <>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <label className="text-xs font-semibold">
                Cohort
                <select
                  className="lab-input mt-2"
                  value={cohort}
                  onChange={(e) => setCohort(e.target.value)}
                >
                  <option>All cohorts</option>
                  {[...new Set(rows.map((r) => r.cohort))].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <button
                className="lab-button-secondary"
                onClick={() =>
                  download(
                    [
                      "Skill,Correct,Total,Accuracy,Seconds",
                      ...insight.skills.map((s) =>
                        [s.name, s.correct, s.total, s.accuracy, s.seconds]
                          .map(safeCSVCell)
                          .join(","),
                      ),
                    ].join("\n"),
                    "sat-lab-teaching-priorities.csv",
                  )
                }
              >
                <Download size={14} /> Export teaching priorities
              </button>
            </div>
            <dl className="mt-5 grid grid-cols-3 gap-3">
              {[
                ["Students", insight.students],
                ["Answers recorded", insight.total],
                ["Practice accuracy", `${insight.accuracy ?? 0}%`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-butter/15 p-4">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="mt-2 font-display text-3xl">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 space-y-3">
              {insight.skills.map((s) => (
                <div
                  key={s.name}
                  className="grid gap-3 rounded-xl border border-line p-4 sm:grid-cols-[1fr_auto]"
                >
                  <div>
                    <strong className="text-sm">{s.name}</strong>
                    <div className="mt-2 flex flex-wrap gap-4 text-xs font-semibold text-tomato">
                      {LESSON_FOR_SKILL[s.name] && (
                        <Link to="/lesson/$slug" params={{ slug: LESSON_FOR_SKILL[s.name]! }}>
                          Teach the method →
                        </Link>
                      )}
                      {ALL_EXAM_QUESTIONS.some((q) => q.skill === s.name) && (
                        <Link
                          to="/practice"
                          search={{
                            view: "bank",
                            ids: ALL_EXAM_QUESTIONS.filter((q) => q.skill === s.name)
                              .slice(0, 6)
                              .map((q) => q.id)
                              .join(","),
                          }}
                        >
                          Build a focused practice pack →
                        </Link>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {s.correct}/{s.total} correct · {s.students} students ·{" "}
                      {s.total < 5
                        ? "Limited evidence: collect more answers"
                        : s.accuracy < 65
                          ? "Teaching priority: rebuild the method"
                          : s.accuracy < 85
                            ? "Practice priority: check transfer"
                            : "Revisit with spaced recall"}
                    </p>
                  </div>
                  <span className="font-mono text-sm text-moss">{s.accuracy}%</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-5 text-xs font-semibold">
              <Link to="/learn" className="text-tomato">
                Align the next lesson →
              </Link>
              <a href="#assignment-builder" className="text-tomato">
                Build focused homework →
              </a>
            </div>
            <div className="mt-5 rounded-xl bg-moss/8 p-5">
              <span className="lab-eyebrow text-moss">Exploratory practice outlook</span>
              {outlook ? (
                <>
                  <h3 className="mt-2 font-display text-2xl">
                    {outlook.projected}% in a seven-day trend projection
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-muted-foreground">
                    A straight-line trend from {outlook.days} dated practice days, through{" "}
                    {outlook.through}. This projects practice accuracy only, assumes comparable
                    questions and continued conditions, and is not an SAT score prediction.
                  </p>
                </>
              ) : (
                <p className="mt-3 text-xs leading-6 text-muted-foreground">
                  Add an optional Date column (YYYY-MM-DD), with at least six practice days spanning
                  two weeks and five answers on each day, to view a cautious seven-day trend
                  projection. We do not invent a forecast from a single snapshot.
                </p>
              )}
            </div>
            <p className="mt-4 text-[11px] leading-6 text-muted-foreground">
              These are descriptive practice metrics, not predicted SAT scores or institutional
              outcome guarantees. Use the connected classroom below for authenticated roster,
              homework, and grading workflows.
            </p>
          </>
        )}
      </div>
    </details>
  );
}
