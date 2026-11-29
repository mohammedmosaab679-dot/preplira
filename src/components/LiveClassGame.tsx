import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Bolt, Copy, Radio } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { LIVE_ROUNDS, type LiveState, type LiveSubject } from "@/lib/class-game";
import {
  controlClassGame,
  enterClassGame,
  getClassGame,
  hostClassGame,
  submitClassAnswer,
} from "@/lib/class-game.functions";
import { GeometryDiagram } from "./GeometryDiagram";
import { formatMathNotation } from "./MathNotation";
import { ClassSkillReport, type AssignSkillDrill } from "./ClassSkillReport";

export function LiveClassGame({
  host = false,
  initialCode = "",
  onAssign,
  courseTitle,
  assigning = false,
}: {
  host?: boolean;
  initialCode?: string;
  onAssign?: AssignSkillDrill | undefined;
  courseTitle?: string | undefined;
  assigning?: boolean;
}) {
  const { user, loading } = useAuth();
  const [id, setId] = useState("");
  const [state, setState] = useState<LiveState | null>(null);
  const [code, setCode] = useState(initialCode === "join" ? "" : initialCode);
  const [subject, setSubject] = useState<LiveSubject>("math");
  const [picked, setPicked] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [refreshError, setRefreshError] = useState("");
  const [copied, setCopied] = useState(false);
  const hostGame = useServerFn(hostClassGame);
  const enter = useServerFn(enterClassGame);
  const read = useServerFn(getClassGame);
  const control = useServerFn(controlClassGame);
  const answer = useServerFn(submitClassAnswer);
  const round = state?.round;
  const completed = state?.phase === "finished";

  useEffect(() => {
    setPicked("");
  }, [round, id]);

  const refresh = useCallback(async () => {
    if (id) {
      setState(await read({ data: { id } }));
      setRefreshError("");
    }
  }, [id, read]);

  useEffect(() => {
    if (!id || completed) return;
    let active = true;
    let timer: number;
    async function poll() {
      try {
        const next = await read({ data: { id } });
        if (!active) return;
        setState(next);
        setRefreshError("");
      } catch (problem) {
        if (active)
          setRefreshError(
            problem instanceof Error ? problem.message : "Connection lost. Retrying…",
          );
      }
      if (active) timer = window.setTimeout(poll, 1200);
    }
    void poll();
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [completed, id, read]);

  async function act(work: () => Promise<unknown>) {
    setBusy(true);
    setError("");
    try {
      await work();
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Try again in a moment.");
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <p>Checking your account…</p>;
  if (!user)
    return (
      <Link
        to="/auth"
        search={{ returnTo: `/competitive?classGame=${encodeURIComponent(initialCode || "join")}` }}
        className="lab-button"
      >
        Sign in as a student to join
      </Link>
    );

  const q = state?.question;
  return (
    <section className="teacher-panel space-y-5" aria-label="Live classroom game">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
          <Radio size={20} /> Live classroom game
        </h2>
        {state && (
          <span className="rounded-full border border-line px-3 py-1 font-mono text-sm">
            {state.code}
          </span>
        )}
      </div>
      {!id ? (
        <form
          className="flex flex-wrap items-end gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            void act(async () => {
              const result = host
                ? await hostGame({ data: { subject } })
                : await enter({ data: { code } });
              setState(null);
              setId(result.id);
            });
          }}
        >
          {host ? (
            <label className="grid gap-1 text-sm font-semibold">
              Question set
              <select
                className="lab-input"
                value={subject}
                onChange={(event) => setSubject(event.target.value as LiveSubject)}
              >
                <option value="math">Math</option>
                <option value="rw">Reading &amp; Writing</option>
                <option value="mixed">Mixed SAT</option>
              </select>
            </label>
          ) : (
            <label className="grid gap-1 text-sm font-semibold">
              Game code
              <input
                className="lab-input font-mono uppercase"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                placeholder="LIVE-XXXXXX"
                required
                pattern="[Ll][Ii][Vv][Ee]-[A-Za-z2-9]{6}"
              />
            </label>
          )}
          <button className="lab-button" disabled={busy}>
            <Bolt size={17} /> {host ? "Create game" : "Join game"}
          </button>
        </form>
      ) : !state ? (
        <p role="status">Opening the live room…</p>
      ) : (
        <>
          {state.phase === "lobby" && (
            <>
              <p>
                {host
                  ? "Share the code or join link with your students."
                  : "You’re in. Wait for your teacher to start the game."}
              </p>
              {host && (
                <div className="flex flex-wrap gap-3">
                  <button
                    className="lab-button-secondary"
                    onClick={() =>
                      void act(async () => {
                        const link = new URL("/competitive", window.location.origin);
                        link.searchParams.set("classGame", state.code);
                        await navigator.clipboard.writeText(link.toString());
                        setCopied(true);
                      })
                    }
                  >
                    <Copy size={15} /> {copied ? "Copied" : "Copy join link"}
                  </button>
                  <button
                    className="lab-button"
                    disabled={busy || !state.players.length}
                    onClick={() =>
                      void act(async () => {
                        await control({ data: { id, action: "start" } });
                        await refresh();
                      })
                    }
                  >
                    Start game
                  </button>
                </div>
              )}
            </>
          )}
          {state.phase === "countdown" && (
            <p className="font-display text-3xl font-bold">Get ready · {state.seconds}</p>
          )}
          {q && (
            <div className="space-y-4 rounded-2xl border border-line p-4">
              <div className="flex justify-between gap-4 font-mono text-sm">
                <span>
                  Round {state.round + 1} / {LIVE_ROUNDS}
                </span>
                <span>{state.seconds}s</span>
              </div>
              {q.passage && <p className="whitespace-pre-wrap leading-7">{q.passage}</p>}
              <h3 className="text-lg font-semibold">{formatMathNotation(q.prompt)}</h3>
              <GeometryDiagram question={q} />
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!picked) return;
                  void act(async () => {
                    await answer({ data: { id, round: state.round, answer: picked } });
                    await refresh();
                  });
                }}
              >
                <fieldset
                  className="grid gap-2 sm:grid-cols-2"
                  disabled={host || busy || state.answered || state.phase !== "question"}
                >
                  <legend className="sr-only">Answer</legend>
                  {q.input === "number" ? (
                    <input
                      className="lab-input"
                      aria-label="Number or fraction"
                      value={picked}
                      onChange={(event) => setPicked(event.target.value)}
                    />
                  ) : (
                    q.choices.map((choice, index) => (
                      <label
                        key={index}
                        className="flex items-start gap-2 rounded-xl border border-line p-3"
                      >
                        <input
                          className="mt-1"
                          type="radio"
                          name="live-answer"
                          checked={picked === String(index)}
                          onChange={() => setPicked(String(index))}
                        />
                        <span>{formatMathNotation(choice)}</span>
                      </label>
                    ))
                  )}
                </fieldset>
                {!host && state.phase === "question" && (
                  <button className="lab-button mt-3" disabled={busy || !picked || state.answered}>
                    {state.answered ? "Answer saved" : "Submit answer"}
                  </button>
                )}
              </form>
              {state.correctAnswer !== undefined && (
                <p className="font-semibold text-moss">
                  Correct answer{" "}
                  {formatMathNotation(
                    q.input === "choice"
                      ? (q.choices[Number(state.correctAnswer)] ?? "")
                      : state.correctAnswer,
                  )}
                </p>
              )}
            </div>
          )}
          {completed && <h3 className="font-display text-xl font-semibold">Final scoreboard</h3>}
          {host && completed && state.skillReport && (
            <ClassSkillReport
              skills={state.skillReport}
              busy={busy || assigning}
              courseTitle={courseTitle ?? "the selected course"}
              {...(onAssign
                ? {
                    onAssign: (skill) => {
                      void onAssign(skill, id, state.reviewedQuestionIds ?? []);
                    },
                  }
                : {})}
            />
          )}
          <ol className="grid gap-1 text-sm" aria-label="Scoreboard">
            {state.players.map(({ name, score }, index) => (
              <li
                key={index}
                className="flex justify-between gap-4 rounded-lg border border-line px-3 py-2"
              >
                <span>
                  {index + 1}. {name}
                </span>
                <strong>{score}</strong>
              </li>
            ))}
          </ol>
          {host && !completed && (
            <button
              className="lab-button-secondary"
              disabled={busy}
              onClick={() =>
                void act(async () => {
                  await control({ data: { id, action: "end" } });
                  await refresh();
                })
              }
            >
              End game
            </button>
          )}
          {completed && (
            <button
              className="lab-button-secondary"
              onClick={() => {
                setId("");
                setState(null);
                setCopied(false);
                setError("");
              }}
            >
              {host ? "Host another game" : "Join another game"}
            </button>
          )}
        </>
      )}
      {(error || refreshError) && (
        <p role="alert" className="text-sm text-tomato">
          {error || refreshError}
        </p>
      )}
    </section>
  );
}
