import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles } from "lucide-react";
import { ProFeatureGate } from "@/components/ProFeatureGate";
import { analyzeExamCheck } from "@/lib/exam-ai.functions";
import { promptText } from "@/lib/exam-ai/question-text";
import { pickQuickCheck, QUICK_CHECK_SIZE } from "@/lib/exam-ai/quick-check";
import type { ExamCheckReport } from "@/lib/exam-ai/schemas";
import type { TrackQuestion } from "@/lib/track-questions";
import { QuestionSet } from "../QuestionSet";
import { ErrorNote, ToolCard, primaryButton, runAi, type ToolProps } from "./shared";

export function QuickCheck({ exam, profile, onUsed, loadBank }: ToolProps) {
  const analyze = useServerFn(analyzeExamCheck);
  const [questions, setQuestions] = useState<TrackQuestion[]>();
  const [picks, setPicks] = useState<Readonly<Record<string, number>>>();
  const [report, setReport] = useState<ExamCheckReport>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function begin() {
    setBusy(true);
    setError("");
    setPicks(undefined);
    setReport(undefined);
    try {
      const set = pickQuickCheck(await loadBank(profile.id));
      if (set.length < 3) setError(`There are no ${profile.name} questions for a quick check yet.`);
      else setQuestions(set);
    } catch {
      setError("The questions could not load. Check your connection and try again.");
    }
    setBusy(false);
  }

  async function run() {
    if (!questions || !picks || busy) return;
    setBusy(true);
    setError("");
    const result = await runAi(
      () =>
        analyze({
          data: {
            exam,
            subject: profile.id,
            items: questions.map((question) => {
              const pick = picks[question.id];
              return {
                skill: question.skill.slice(0, 80),
                question: promptText(question).slice(0, 400),
                picked: (pick === undefined ? "skipped" : question.choices[pick]!).slice(0, 300),
                correct: question.choices[question.answer]!.slice(0, 300),
                ok: pick === question.answer,
              };
            }),
          },
        }),
      "The quick check could not be analyzed. Try again.",
    );
    if (typeof result === "string") setError(result);
    else setReport(result.report);
    setBusy(false);
    onUsed();
  }

  return (
    <div className="grid gap-5">
      <ToolCard
        title="Quick check"
        intro={`${QUICK_CHECK_SIZE} questions from across ${profile.name}. The questions are free; the AI analysis of your weak spots is part of Pro.`}
      >
        <button
          type="button"
          className={primaryButton}
          disabled={busy}
          onClick={() => void begin()}
        >
          {questions ? "Start a new check" : "Start the check"}
        </button>
        <ErrorNote>{error}</ErrorNote>
        {picks && !report && (
          <ProFeatureGate
            title="See the pattern behind your misses."
            description="Pro turns this quick check into a short report: your weakest skills, why the wrong picks were tempting and what to do next."
          >
            <button
              type="button"
              className={primaryButton}
              disabled={busy}
              onClick={() => void run()}
            >
              <Sparkles size={16} aria-hidden="true" />{" "}
              {busy ? "Reading your answers…" : "Analyze my answers"}
            </button>
          </ProFeatureGate>
        )}
        {report && (
          <div
            className="rounded-xl border border-line bg-paper p-5 text-sm leading-6"
            role="status"
          >
            <p className="font-medium">{report.summary}</p>
            <ul className="mt-4 grid gap-4">
              {report.weakSpots.map((spot) => (
                <li key={spot.skill}>
                  <h3 className="font-semibold">{spot.skill}</h3>
                  <p className="text-muted-foreground">{spot.pattern}</p>
                  <p>{spot.tip}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </ToolCard>
      {questions && (
        <QuestionSet
          questions={questions}
          track={exam}
          area={profile.id}
          areaLabel={`${profile.name} quick check`}
          correction={false}
          onPicks={setPicks}
        />
      )}
    </div>
  );
}
