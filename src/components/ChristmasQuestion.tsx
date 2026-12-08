import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Clock, Gift, XCircle } from "lucide-react";
import {
  CHRISTMAS_QUESTIONS,
  CHRISTMAS_QUESTION_CREDITS,
  cairoDay,
  countdown,
} from "@/lib/christmas";
import {
  answerChristmasQuestion,
  christmasQuestionKey,
  useChristmasQuestion,
} from "@/hooks/use-christmas-question";
import "./christmas.css";

const LETTERS = ["A", "B", "C", "D"] as const;
const CHRISTMAS_DAY = "2026-12-25";

/** Midnight Cairo time after `now`, worked out without a date library. */
function nextCairoMidnight(now: number) {
  const day = cairoDay(now);
  for (let hours = 0; hours <= 26; hours += 1) {
    const at = Math.floor(now / 3_600_000) * 3_600_000 + hours * 3_600_000;
    if (at > now && cairoDay(at) !== day) {
      // Step back minute by minute inside that hour to the exact change of day.
      let edge = at;
      while (cairoDay(edge - 60_000) !== day) edge -= 60_000;
      return edge;
    }
  }
  return now + 86_400_000;
}

function daysToChristmas(now: number) {
  const today = Date.parse(cairoDay(now));
  return Math.round((Date.parse(CHRISTMAS_DAY) - today) / 86_400_000);
}

/**
 * One Christmas question a day with a countdown to the next one. Students get one try; a correct
 * answer earns credits once. The server grades it, so the key never reaches the page early.
 */
export function ChristmasQuestion({
  userId,
  signedIn,
  onAnswered,
}: {
  userId: string | undefined;
  signedIn: boolean;
  onAnswered?: () => void;
}) {
  const queryClient = useQueryClient();
  const { data: status, refetch, isError } = useChristmasQuestion(userId);
  const [now, setNow] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const day = status?.day ?? (now === null ? null : cairoDay(now));
  const resetsAt = status?.resetsAt;
  // Worked out once a day, not on every tick of the clock.
  const nextQuestionAt = useMemo(
    () => (resetsAt ? Date.parse(resetsAt) : day ? nextCairoMidnight(Date.now()) : 0),
    [resetsAt, day],
  );
  useEffect(() => {
    if (status && now !== null && now >= nextQuestionAt) void refetch();
  }, [status, now, nextQuestionAt, refetch]);
  if (now === null || day === null) return null;
  const question = CHRISTMAS_QUESTIONS[day];
  if (!question || (status && !status.open)) return null;
  const result = status?.result ?? null;
  const left = daysToChristmas(now);

  async function answer(choice: number) {
    if (!userId || busy || result) return;
    setBusy(true);
    setError("");
    try {
      const saved = await answerChristmasQuestion(choice);
      queryClient.setQueryData(christmasQuestionKey(userId), {
        ...(status ?? { open: true, day, resetsAt: "" }),
        result: saved,
      });
      onAnswered?.();
    } catch (problem) {
      setError((problem as { message?: string })?.message || "Your answer could not be saved.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="christmas-question" aria-labelledby="christmas-question-title">
      <div className="christmas-question__head">
        <div>
          <p className="christmas-question__kicker">
            <Gift size={15} aria-hidden="true" />
            {left > 0
              ? `${left} ${left === 1 ? "day" : "days"} to Christmas`
              : left === 0
                ? "Merry Christmas!"
                : "Last Christmas question"}
          </p>
          <h2 id="christmas-question-title" className="font-display text-3xl font-semibold">
            Daily Christmas question
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            One try a day. Answer correctly for {CHRISTMAS_QUESTION_CREDITS} credits.
          </p>
        </div>
        <p className="christmas-question__clock">
          <Clock size={16} aria-hidden="true" />
          <span>
            {day === "2026-12-26" ? "Christmas questions end in" : "Next question in"}{" "}
            <span className="font-mono tabular-nums">{countdown(nextQuestionAt, now)}</span>
          </span>
        </p>
      </div>
      <div className="christmas-question__card">
        <p className="christmas-question__subject">{question.subject}</p>
        {question.passage && <p className="christmas-question__passage">{question.passage}</p>}
        <p className="mt-3 font-semibold">{question.stem}</p>
        <div className="christmas-question__choices" role="group" aria-label="Answer choices">
          {question.choices.map((choice, index) => {
            const picked = result?.choice === index;
            const key = result?.answer === index;
            return (
              <button
                key={LETTERS[index]}
                type="button"
                className="christmas-question__choice"
                data-state={result ? (key ? "key" : picked ? "wrong" : undefined) : undefined}
                aria-pressed={picked}
                disabled={!userId || busy || Boolean(result)}
                onClick={() => void answer(index)}
              >
                <span className="christmas-question__letter">{LETTERS[index]}</span>
                <span>{choice}</span>
                {result && key && <CheckCircle2 size={18} aria-label="Correct answer" />}
                {result && picked && !key && <XCircle size={18} aria-label="Your answer" />}
              </button>
            );
          })}
        </div>
        <div role="status" className="mt-3 text-sm">
          {result ? (
            result.correct ? (
              <p className="font-semibold">
                ✓ Correct! {result.credits > 0 ? `+${result.credits} credits added.` : "Nice work."}
              </p>
            ) : (
              <p className="font-semibold">
                ✗ Not this time. The answer was {LETTERS[result.answer] ?? "?"}. Come back tomorrow
                for a new question.
              </p>
            )
          ) : busy ? (
            "Checking your answer…"
          ) : null}
        </div>
        {error && (
          <p role="alert" className="mt-2 text-sm text-tomato">
            {error}
          </p>
        )}
        {!signedIn && (
          <Link
            to="/auth"
            search={{ returnTo: "/credit-store" }}
            className="lab-button mt-3 inline-flex"
          >
            Sign in to answer
          </Link>
        )}
        {signedIn && !userId && (
          <p className="mt-3 text-sm text-muted-foreground">
            The Christmas question is for student accounts.
          </p>
        )}
        {userId && isError && (
          <p className="mt-3 text-sm text-muted-foreground">
            Answers open when the database update goes live.
          </p>
        )}
      </div>
    </section>
  );
}
