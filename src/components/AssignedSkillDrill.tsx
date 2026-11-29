import { useState } from "react";
import { DrillPlayer, DrillReport } from "@/components/DrillPlayer";
import type { ExamQuestion } from "@/lib/exam-bank";
import { classDrillResponse, classDrillResponseLabel } from "@/lib/class-skill-report";
import type { DrillAnswer } from "@/lib/training";

export function AssignedSkillDrill({
  questions,
  body,
  onSubmit,
}: {
  questions: ExamQuestion[];
  body?: string | undefined;
  onSubmit: (body: string) => Promise<boolean>;
}) {
  const [running, setRunning] = useState(false);
  const [answers, setAnswers] = useState<DrillAnswer[]>();
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  async function submit() {
    if (!answers || busy) return;
    setBusy(true);
    try {
      setSaved(await onSubmit(classDrillResponse(answers.map((answer) => answer.value))));
    } finally {
      setBusy(false);
    }
  }

  if (running)
    return (
      <div className="mt-4">
        <DrillPlayer
          questions={questions}
          title="Class follow-up drill"
          onExit={() => setRunning(false)}
          onFinish={(result) => {
            setAnswers(result);
            setRunning(false);
          }}
        />
      </div>
    );
  if (answers)
    return (
      <div className="mt-4">
        {saved || body ? (
          <DrillReport questions={questions} answers={answers} title="Class follow-up drill" />
        ) : (
          <button
            type="button"
            className="lab-button"
            disabled={busy}
            onClick={() => void submit()}
          >
            {busy ? "Submitting…" : "Submit drill to your teacher"}
          </button>
        )}
      </div>
    );
  return body ? (
    <p className="mt-3 text-sm font-semibold">{classDrillResponseLabel(questions, body)}</p>
  ) : (
    <button type="button" className="lab-button mt-3" onClick={() => setRunning(true)}>
      Start follow-up drill
    </button>
  );
}
