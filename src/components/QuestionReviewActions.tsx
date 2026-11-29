import { useState } from "react";
import { Flag, RotateCcw } from "lucide-react";
import { QuestionAttempt } from "./DrillPlayer";
import { PREPLIRA_SUPPORT_EMAIL } from "./PolicyLinks";
import { type ExamQuestion } from "@/lib/exam-bank";
import { sameSkillQuestion } from "@/lib/practice-bank";
import { readHistory } from "@/lib/study-history";
import { answerIsValid, saveDrill } from "@/lib/training";

export function QuestionReviewActions({
  question,
  exclude,
  userId,
  location,
}: {
  question: ExamQuestion;
  exclude?: ExamQuestion[];
  userId: string | undefined;
  location: string;
}) {
  const [fresh, setFresh] = useState<ExamQuestion>();
  const [noMatch, setNoMatch] = useState(false);
  const [value, setValue] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [started, setStarted] = useState(0);
  const [report, setReport] = useState(false);
  const [reason, setReason] = useState("Answer or explanation");
  function start() {
    const seen = readHistory(userId).flatMap((attempt) =>
      attempt.items.flatMap((item) => (item.examDetail ? [item.examDetail] : [])),
    );
    const match = sameSkillQuestion(question, exclude ?? [], seen);
    setFresh(match);
    setNoMatch(!match);
    setValue("");
    setRevealed(false);
    setStarted(Date.now());
  }
  const email =
    "mailto:" +
    PREPLIRA_SUPPORT_EMAIL +
    "?subject=" +
    encodeURIComponent("Preplira question report") +
    "&body=" +
    encodeURIComponent(
      "Question ID: " +
        question.id +
        "\nLocation: " +
        location +
        "\nIssue: " +
        reason +
        "\n\nWhat needs fixing?\n",
    );
  return (
    <div className="mt-4 space-y-3 border-t border-line pt-3">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="lab-button-secondary"
          aria-expanded={Boolean(fresh)}
          onClick={fresh ? () => setFresh(undefined) : start}
        >
          <RotateCcw size={14} />
          {fresh ? "Close follow-up" : "Try a fresh question on this skill"}
        </button>
        <button
          type="button"
          className="lab-button-secondary"
          aria-expanded={report}
          onClick={() => setReport(!report)}
        >
          <Flag size={14} /> Report a question
        </button>
      </div>
      {report && (
        <div className="rounded-lg border border-line p-3 text-sm">
          <label className="block">
            What’s wrong?
            <select
              className="lab-input mt-2"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
            >
              <option>Answer or explanation</option>
              <option>Broken or missing diagram</option>
              <option>Confusing wording</option>
              <option>Something else</option>
            </select>
          </label>
          <p className="mt-2 text-xs text-muted-foreground">
            The draft includes the question ID. You can add details before you send it.
          </p>
          <a href={email} className="mt-3 inline-block font-semibold underline">
            Open email draft
          </a>
        </div>
      )}
      {noMatch && (
        <p role="status" className="text-sm text-muted-foreground">
          You’ve already seen the available questions on this exact skill.
        </p>
      )}
      {fresh && (
        <section aria-label="Same-skill follow-up" className="rounded-lg border border-line p-3">
          <QuestionAttempt
            key={fresh.id}
            question={fresh}
            value={value}
            onAnswer={setValue}
            revealed={revealed}
          />
          {revealed ? (
            <button type="button" className="lab-button-secondary mt-3" onClick={start}>
              Try another
            </button>
          ) : (
            <button
              type="button"
              className="lab-button mt-3"
              disabled={!answerIsValid(fresh, value)}
              onClick={() => {
                saveDrill(
                  "Same-skill follow-up",
                  [fresh],
                  [{ value, seconds: Math.round((Date.now() - started) / 1000) }],
                  undefined,
                  userId,
                );
                setRevealed(true);
              }}
            >
              Check follow-up answer
            </button>
          )}
        </section>
      )}
    </div>
  );
}
