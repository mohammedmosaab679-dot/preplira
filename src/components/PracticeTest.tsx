import { useEffect, useRef, useState } from "react";
import { useGameProgress } from "@/hooks/use-game-progress";
import { REWARDS } from "@/lib/rewards";
import { QUESTIONS } from "@/lib/question-bank";
import { saveResults } from "@/lib/last-results";

export function PracticeTest() {
  const [current, setCurrent] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(() => QUESTIONS.map(() => null));
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const [earned, setEarned] = useState(0);
  const [newUnlocks, setNewUnlocks] = useState<string[]>([]);
  const { awardQuestions } = useGameProgress();
  const awardedRef = useRef(false);

  useEffect(() => {
    if (!done || awardedRef.current) return;
    awardedRef.current = true;
    void saveResults("Homepage quick practice", QUESTIONS, answers);
    void awardQuestions(QUESTIONS, answers).then(({ awarded, newlyUnlocked }) => {
      setEarned(awarded);
      setNewUnlocks(newlyUnlocked);
    });
  }, [done, answers, awardQuestions]);

  const question = QUESTIONS[current]!;
  const answered = answers.filter((answer) => answer !== null).length;
  const accuracy = answered ? Math.round((correct / answered) * 100) : 0;

  function choose(index: number) {
    if (picked !== null) return;
    setPicked(index);
    setAnswers((currentAnswers) => currentAnswers.map((answer, i) => i === current ? index : answer));
    if (index === question.answer) setCorrect((value) => value + 1);
  }

  function next() {
    if (current + 1 >= QUESTIONS.length) setDone(true);
    else {
      setCurrent((value) => value + 1);
      setPicked(null);
    }
  }

  function restart() {
    setCurrent(0);
    setPicked(null);
    setAnswers(QUESTIONS.map(() => null));
    setCorrect(0);
    setDone(false);
    setEarned(0);
    setNewUnlocks([]);
    awardedRef.current = false;
  }

  return (
    <section id="test" className="border-y border-line bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">Quick practice — learn from every answer</h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-paper/50">02 / test</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-[min(4vw,24px)] bg-paper/5 p-8 outline-1 -outline-offset-1 outline-paper/10">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-butter">Practice accuracy</div>
            <div className="mt-3 font-display text-7xl leading-none font-bold tracking-tight md:text-8xl">{accuracy}%</div>
            <div className="mt-2 font-mono text-xs text-paper/50">{correct} correct · {answered} answered</div>
            <div className="mt-6 h-2 overflow-hidden rounded-full bg-paper/10">
              <div className="h-full rounded-full bg-moss transition-all duration-500" style={{ width: `${accuracy}%` }} />
            </div>
            <p className="mt-6 text-sm text-pretty text-paper/60">
              {done
                ? correct === QUESTIONS.length
                  ? "Perfect run. Review why each correct answer works, then move to targeted practice."
                  : `You got ${correct} of ${QUESTIONS.length}. Use the explanations to turn each miss into a rule you can reuse.`
                : "This percentage is your accuracy on this short practice set — not a projected SAT scaled score."}
            </p>
          </div>

          <div className="rounded-[min(4vw,24px)] bg-paper p-6 text-ink outline-1 -outline-offset-1 outline-ink/10 md:p-8">
            {done ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="font-display text-6xl font-bold text-moss">{Math.round((correct / QUESTIONS.length) * 100)}%</div>
                <p className="mt-3 max-w-[36ch] text-pretty text-muted-foreground">Final practice accuracy — {correct}/{QUESTIONS.length} correct.</p>
                <div className="mt-6 rounded-full bg-butter/25 px-5 py-2 font-mono text-sm font-bold text-ink">+{earned} credits earned</div>
                {newUnlocks.length > 0 && (
                  <div className="mt-4 grid gap-2">
                    {newUnlocks.map((key) => {
                      const reward = REWARDS.find((reward) => reward.key === key);
                      if (!reward) return null;
                      return <div key={key} className="animate-rise rounded-xl bg-moss/10 px-4 py-2 text-sm font-semibold text-moss">{reward.icon} {reward.name} unlocked!</div>;
                    })}
                  </div>
                )}
                <button onClick={restart} className="mt-8 rounded-full bg-tomato px-6 py-3 text-sm font-semibold text-tomato-ink transition-colors hover:bg-ink">Retake the set</button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-tomato">{question.skill}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">{current + 1} / {QUESTIONS.length}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-pretty text-muted-foreground">{question.passage}</p>
                <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-balance">{question.question}</h3>
                <div className="mt-5 grid gap-2">
                  {question.options.map((option, index) => {
                    const isPicked = picked === index;
                    const isAnswer = index === question.answer;
                    let style = "border-line bg-paper hover:border-ink hover:bg-ink hover:text-paper";
                    if (picked !== null) {
                      if (isAnswer) style = "border-moss bg-moss text-paper";
                      else if (isPicked) style = "border-tomato bg-tomato text-tomato-ink";
                      else style = "border-line bg-paper opacity-60";
                    }
                    return (
                      <div key={index}>
                        <button onClick={() => choose(index)} disabled={picked !== null} className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${style}`}>
                          <span className="mr-2 font-mono text-xs">{String.fromCharCode(65 + index)}.</span>{option.text}
                          {picked !== null && isAnswer && <span className="float-right font-mono text-[10px] uppercase tracking-[0.15em]">✓ correct</span>}
                          {picked !== null && isPicked && !isAnswer && <span className="float-right font-mono text-[10px] uppercase tracking-[0.15em]">✗ your pick</span>}
                        </button>
                        {picked !== null && (isAnswer || isPicked) && <p className={`mt-1.5 mb-1 rounded-lg px-3 py-2 text-xs leading-relaxed ${isAnswer ? "bg-moss/10 text-moss" : "bg-tomato/10 text-tomato"}`}>{option.why}</p>}
                      </div>
                    );
                  })}
                </div>
                {picked !== null && (
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <p className={`text-sm font-semibold ${picked === question.answer ? "text-moss" : "text-tomato"}`}>
                      {picked === question.answer ? "Correct — lock in why it works." : `Not quite — the answer is ${String.fromCharCode(65 + question.answer)}.`}
                    </p>
                    <button onClick={next} className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper transition-colors hover:bg-tomato hover:text-tomato-ink">{current + 1 >= QUESTIONS.length ? "See results" : "Next →"}</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
