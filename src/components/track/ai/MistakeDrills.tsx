import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles } from "lucide-react";
import { generateExamDrill } from "@/lib/exam-ai.functions";
import { loadRecords, type SetRecord } from "@/lib/exam-ai/record";
import type { ExamDrillQuestion, MissedQuestion } from "@/lib/exam-ai/schemas";
import type { TrackQuestion } from "@/lib/track-questions";
import { QuestionSet } from "../QuestionSet";
import { ErrorNote, ToolCard, primaryButton, quietButton, runAi, type ToolProps } from "./shared";

const toSet = (skill: string, questions: ExamDrillQuestion[]): TrackQuestion[] => {
  const id = Date.now().toString(36);
  return questions.map((question, index) => ({
    id: `drill-${id}-${index}`,
    skill,
    prompt: question.question,
    choices: question.choices,
    answer: question.answer,
    explanation: question.explanation,
    ...(question.passage
      ? {
          passage: {
            id: `drill-${id}-${index}-p`,
            title: skill,
            paragraphs: question.passage.split(/\n+/),
          },
        }
      : {}),
  }));
};

export function MistakeDrills({ exam, profile, userId, onUsed }: ToolProps) {
  const make = useServerFn(generateExamDrill);
  const [records, setRecords] = useState<SetRecord[] | null>(null);
  const [chosen, setChosen] = useState(0);
  const [count, setCount] = useState(3);
  const [drill, setDrill] = useState<{ diagnosis: string; questions: TrackQuestion[] }>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    void loadRecords(exam, userId).then((rows) => {
      if (active) setRecords(rows.filter((row) => row.subject === profile.id));
    });
    return () => {
      active = false;
    };
  }, [exam, profile.id, userId]);

  const missed = useMemo(() => {
    const seen = new Map<string, MissedQuestion>();
    for (const item of (records ?? []).flatMap((record) => record.missed)) {
      const key = `${item.question}|${item.choices.join("|")}`;
      if (!seen.has(key)) seen.set(key, item);
    }
    return [...seen.values()].slice(0, 15);
  }, [records]);

  async function run() {
    const item = missed[chosen];
    if (!item || busy) return;
    setBusy(true);
    setError("");
    setDrill(undefined);
    const result = await runAi(
      () => make({ data: { exam, subject: profile.id, missed: item, count } }),
      "The drill could not be written. Try again.",
    );
    if (typeof result === "string") setError(result);
    else
      setDrill({ diagnosis: result.diagnosis, questions: toSet(result.skill, result.questions) });
    setBusy(false);
    onUsed();
  }

  if (records === null) return <div className="track-card h-40 animate-pulse" />;
  return (
    <div className="grid gap-5">
      <ToolCard
        title="Mistake drills"
        intro={`Pick a question you missed in ${profile.name}. The AI says what went wrong and writes new questions on the same skill.`}
      >
        {missed.length ? (
          <>
            <ul className="grid max-h-96 gap-2 overflow-y-auto pr-1" aria-label="Missed questions">
              {missed.map((item, index) => (
                <li key={index}>
                  <button
                    type="button"
                    aria-pressed={chosen === index}
                    onClick={() => setChosen(index)}
                    className={`w-full rounded-xl border p-3 text-left text-sm ${chosen === index ? "border-tomato bg-accent/40" : "border-line hover:border-tomato"}`}
                  >
                    <span className="text-xs font-semibold text-muted-foreground">
                      {item.skill}
                      {item.picked < 0 && " · skipped"}
                    </span>
                    <span className="mt-1 line-clamp-2 block">{item.question}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              <label className="text-sm font-semibold">
                New questions{" "}
                <select
                  className="lab-input ml-2 inline-block w-auto"
                  value={count}
                  onChange={(event) => setCount(Number(event.target.value))}
                >
                  {[2, 3, 4, 5].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                className={primaryButton}
                disabled={busy}
                onClick={() => void run()}
              >
                <Sparkles size={16} aria-hidden="true" />{" "}
                {busy ? "Writing and checking…" : "Make my drill"}
              </button>
            </div>
          </>
        ) : (
          <div>
            <p className="text-sm">
              No missed questions here yet. Finish an {profile.name} set and your misses will
              appear.
            </p>
            <Link to={`/${exam}/practice` as "/act/practice"} className={`${quietButton} mt-4`}>
              Start practicing
            </Link>
          </div>
        )}
        <ErrorNote>{error}</ErrorNote>
        {drill && (
          <p
            role="status"
            className="rounded-xl border border-line bg-accent/40 p-4 text-sm leading-6"
          >
            {drill.diagnosis}
          </p>
        )}
      </ToolCard>
      {drill && (
        <QuestionSet
          questions={drill.questions}
          track={exam}
          area={profile.id}
          areaLabel={`${profile.name} drill`}
          record={false}
        />
      )}
    </div>
  );
}
