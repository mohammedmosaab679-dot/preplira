import { useQueryClient } from "@tanstack/react-query";
import { creditStoreKey } from "@/hooks/use-credit-store";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  Check,
  Clock3,
  CloudRain,
  Copy,
  Flag,
  GraduationCap,
  Play,
  Swords,
  Trophy,
  Users,
  Calculator,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useAccountRole } from "@/hooks/use-account-role";
import {
  createArena,
  joinArena,
  getArenaState,
  arenaAction,
  submitArenaAnswer,
} from "@/lib/competitive.functions";
import {
  ARENA_SECONDS,
  CREDIT_RANKS,
  RAIN_DURATIONS,
  creditRank,
  nextCreditRank,
  type ArenaMode,
  type ArenaState,
  type RainDuration,
} from "@/lib/competitive";
import { PageShell, LoginGate } from "./PageShell";
import { Leaderboard } from "./Leaderboard";
import { RewardsSection } from "./RewardsSection";
import { FormulaReference } from "@/components/ExamCalculator";
import { CalculatorDock } from "./CalculatorDock";
import { GeometryDiagram } from "./GeometryDiagram";
import { CreditToken } from "./CreditToken";
import { RankBadge } from "./RankBadge";
import { TournamentTeamPanel } from "./TournamentTeamPanel";
import { TOURNAMENT_PREFIX } from "@/lib/arena-tournaments";
import { formatMathNotation } from "./MathNotation";
import { ExamBreak, ExamWorkspace, examTime, type WorkspaceState } from "./ExamWorkspace";
export function CompetitivePractice({
  roomId,
  invite,
  onOpenRoom,
  onTour,
}: {
  roomId?: string | undefined;
  invite?: string | undefined;
  onOpenRoom: (id: string) => void;
  onTour?: () => void;
}) {
  const { user, loading } = useAuth();
  const { role, roleLoading, roleError } = useAccountRole(user);
  const [view, setView] = useState("arena"),
    [mode, setMode] = useState<ArenaMode>("rain"),
    [rainDuration, setRainDuration] = useState<RainDuration>(ARENA_SECONDS.rain),
    [code, setCode] = useState(invite ?? ""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const create = useServerFn(createArena),
    join = useServerFn(joinArena);
  useEffect(() => {
    if (invite) setCode(invite);
  }, [invite]);
  async function start(solo: boolean) {
    setBusy(true);
    setError("");
    try {
      const result = await create({
        data: { mode, solo, ...(mode === "rain" ? { rainDuration } : {}) },
      });
      onOpenRoom(result.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create the session.");
    } finally {
      setBusy(false);
    }
  }
  async function enter(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result = await join({ data: { code } });
      onOpenRoom(result.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not join this room.");
    } finally {
      setBusy(false);
    }
  }
  if (roomId && user && role === "student") return <ArenaRoom key={roomId} roomId={roomId} />;
  return (
    <PageShell
      kicker="Competitive practice"
      title="A little rivalry. A lot of progress."
      intro="Play solo, invite a group, or join a scheduled tournament."
    >
      <section className="arena-hero">
        <div>
          <span className="lab-eyebrow text-butter">Your next personal best starts here</span>
          <h2 className="mt-4 font-display text-4xl leading-tight">
            Make practice
            <br />
            <em className="text-butter">a shared challenge.</em>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-paper/65">
            Same paper. Same starting line. Credits for correct answers—and a little extra for a
            friendly win.
          </p>
          <Link id="question-rain-tournaments" to="/tournaments" className="lab-button mt-5">
            <Trophy size={16} /> Open tournament arena <ArrowRight size={15} />
          </Link>
        </div>
        <div className="arena-hero-mark" aria-hidden="true">
          <CloudRain size={70} />
          <span>{examTime(rainDuration)}</span>
          <small>QUESTION RAIN</small>
        </div>
      </section>
      <nav className="my-7 flex flex-wrap gap-2" aria-label="Competitive practice sections">
        <Link to="/credit-store" className="lab-button-secondary">
          <CreditToken className="size-5" /> Credit Store
        </Link>
        {onTour && <button type="button" onClick={onTour} className="lab-button-secondary">Arena tour</button>}
        <Link to="/competitive" search={{ classGame: "join" }} className="lab-button-secondary">
          Join a classroom game
        </Link>
        {[
          ["arena", "Play"],
          ["rankings", "Global rankings"],
          ["ranks", "Rank ladder"],
          ["rewards", "Rewards"],
        ].map(([value, label]) => (
          <button
            key={value}
            aria-pressed={view === value}
            onClick={() => setView(value!)}
            className={view === value ? "lab-button" : "lab-button-secondary"}
          >
            {label}
          </button>
        ))}
      </nav>
      {view === "rankings" ? (
        <Leaderboard />
      ) : view === "ranks" ? (
        <RankLadder />
      ) : view === "rewards" ? (
        <RewardsSection />
      ) : (
        <>
          <div className="grid gap-5 md:grid-cols-2">
            {(
              [
                {
                  value: "rain",
                  title: "Question Rain",
                  time: "5–20 minutes",
                  icon: CloudRain,
                  body: "A fast, mixed-subject stream. Solve as many questions correctly as you can before the shared timer ends.",
                  credits:
                    "1 credit per correct answer · up to 20 per run · 2-credit friend win bonus",
                },
                {
                  value: "full",
                  title: "The full-length face-off",
                  time: "98 questions · 134 min + break",
                  icon: GraduationCap,
                  body: "Four timed modules, a scheduled break, and the same original practice paper for every player.",
                  credits:
                    "1 credit per correct answer · up to 75 per sitting · 5-credit friend win bonus",
                },
              ] as const
            ).map((item) => (
              <button
                key={item.value}
                aria-pressed={mode === item.value}
                onClick={() => setMode(item.value)}
                className={`arena-mode-card ${mode === item.value ? "is-active" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <item.icon size={28} className="text-moss" />
                  <span className="rounded-full bg-ink/5 px-3 py-2 font-mono text-[10px]">
                    {item.time}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-3xl">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.body}</p>
                <p className="mt-4 border-t border-line pt-4 text-[11px] leading-6 text-moss">
                  {item.credits}
                </p>
              </button>
            ))}
          </div>
          <div className="teacher-panel mt-6">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div>
                <span className="lab-eyebrow text-tomato">
                  {mode === "rain" ? "Question Rain" : "Full-length face-off"}
                </span>
                <h2 className="mt-3 font-display text-2xl">Choose your starting line.</h2>
              </div>
              {loading || roleLoading ? (
                <p className="text-xs">Checking your account…</p>
              ) : role === "student" ? (
                <div className="flex flex-wrap gap-3">
                  <button
                    disabled={busy}
                    className="lab-button disabled:opacity-40"
                    onClick={() => void start(true)}
                  >
                    <Play size={15} />
                    Play solo
                  </button>
                  <button
                    disabled={busy}
                    className="lab-button-secondary disabled:opacity-40"
                    onClick={() => void start(false)}
                  >
                    <Swords size={15} />
                    Create a group room
                  </button>
                </div>
              ) : user ? (
                <p role="alert" className="text-sm text-tomato">
                  {roleError ||
                    "Credit competitions are for student accounts. Your teacher tools are in the Teachers Hub."}
                </p>
              ) : (
                <Link
                  to="/auth"
                  search={{
                    returnTo: roomId
                      ? `/competitive?room=${encodeURIComponent(roomId)}`
                      : invite
                        ? `/competitive?invite=${encodeURIComponent(invite)}`
                        : "/competitive",
                  }}
                  className="lab-button"
                >
                  Sign in to play
                  <ArrowRight size={15} />
                </Link>
              )}
            </div>
            {mode === "rain" && (
              <fieldset disabled={busy} className="mt-5">
                <legend className="mb-2 text-xs font-semibold">Round length</legend>
                <div className="flex flex-wrap gap-2">
                  {RAIN_DURATIONS.map((seconds) => (
                    <label key={seconds}>
                      <input
                        type="radio"
                        name="rain-duration"
                        checked={rainDuration === seconds}
                        onChange={() => setRainDuration(seconds)}
                        className="peer sr-only"
                      />
                      <span
                        className={`${rainDuration === seconds ? "lab-button" : "lab-button-secondary"} cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2`}
                      >
                        {seconds / 60} min
                      </span>
                    </label>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  In a group room, everyone plays for the length the host chooses.
                </p>
              </fieldset>
            )}
            {user && role === "student" && (
              <form
                onSubmit={enter}
                className="mt-6 flex flex-wrap items-end gap-3 border-t border-line pt-5"
              >
                <label className="min-w-40 flex-1 text-xs font-semibold">
                  Have a friend's room code?
                  <input
                    required
                    minLength={6}
                    maxLength={24}
                    value={code}
                    onChange={(event) => setCode(event.target.value.toUpperCase())}
                    className="lab-input mt-2 font-mono uppercase"
                    placeholder="ROOM CODE"
                  />
                </label>
                <button disabled={busy} className="lab-button-secondary disabled:opacity-40">
                  Join room
                  <Users size={15} />
                </button>
              </form>
            )}
            {error && (
              <p role="alert" className="mt-4 rounded-lg bg-tomato/10 p-3 text-sm text-tomato">
                {error}
              </p>
            )}
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {[
              [
                ShieldCheck,
                "Server-verified scores",
                "The server checks answers and timing. Browser-supplied scores are never accepted.",
              ],
              [
                Trophy,
                "Credits that keep their value",
                "Practice and competition share a 100-credit rolling daily cap. Ties split the friend bonus.",
              ],
              [
                Flag,
                "A steady climb",
                "Your rank uses lifetime earned credits, even when you spend your balance on rewards.",
              ],
            ].map(([Icon, title, body]) => {
              const FeatureIcon = Icon as typeof Trophy;
              return (
                <div key={title as string} className="teacher-panel">
                  <FeatureIcon size={21} className="text-moss" />
                  <h3 className="mt-3 text-sm font-semibold">{title as string}</h3>
                  <p className="mt-2 text-xs leading-6 text-muted-foreground">{body as string}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-[11px] text-muted-foreground">
            Free for student accounts · up to 10 competitive sessions per rolling 24 hours. Your
            private room uses a shared server clock; keep the page online for answer submission.
          </p>
        </>
      )}
    </PageShell>
  );
}
export function RankLadder() {
  return (
    <section id="rank-badges" className="teacher-panel scroll-mt-24">
      <span className="lab-eyebrow text-moss">Earn your place</span>
      <h2 className="mt-3 font-display text-3xl">From first steps to Master.</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Rank names celebrate practice; they do not represent an official SAT score. A new account
        with 0 credits starts Unranked.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {CREDIT_RANKS.map((rank, index) => (
          <div key={rank.name} className="rank-ladder-card">
            <RankBadge rank={rank} size="large" decorative />
            <div>
              <strong className="font-display text-xl">{rank.name}</strong>
              <p className="mt-1 text-xs text-muted-foreground">
                {rank.min.toLocaleString()}
                {index === CREDIT_RANKS.length - 1
                  ? "+"
                  : `–${(CREDIT_RANKS[index + 1]!.min - 1).toLocaleString()}`}{" "}
                earned credits
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-butter/15 p-5">
        <strong className="text-sm">Earn 10,000 lifetime credits to unlock 50% off Pro.</strong>
        <p className="mt-2 text-xs leading-6 text-muted-foreground">
          The discount uses lifetime earned credits, so redeeming rewards never removes your
          eligibility.
        </p>
      </div>
    </section>
  );
}

export function ArenaRoom({
  roomId,
  returnTo = "/competitive",
}: {
  roomId: string;
  returnTo?: "/competitive" | "/tournaments";
}) {
  const load = useServerFn(getArenaState),
    act = useServerFn(arenaAction),
    save = useServerFn(submitArenaAnswer);
  const [state, setState] = useState<ArenaState | null>(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [now, setNow] = useState(Date.now()),
    [offset, setOffset] = useState(0),
    [drafts, setDrafts] = useState<Record<string, string>>({}),
    [calculator, setCalculator] = useState(false),
    [reference, setReference] = useState(false);
  const queryClient = useQueryClient();
  const playerId = state?.myId;
  const awarded = state?.players.find((player) => player.userId === playerId)?.creditsAwarded;
  useEffect(() => {
    if (playerId && awarded) void queryClient.invalidateQueries({ queryKey: creditStoreKey(playerId) });
  }, [playerId, awarded, roomId, queryClient]);
  const tournament = state?.joinCode.startsWith(TOURNAMENT_PREFIX) === true;
  const [focus, setFocus] = useState({ supported: false, fullscreen: false, visible: true });
  const ownsFullscreen = useRef(false);
  useEffect(() => {
    if (!tournament) return;
    function syncFocus() {
      setFocus({
        supported: document.fullscreenEnabled === true,
        fullscreen: document.fullscreenElement === document.documentElement,
        visible: !document.hidden,
      });
    }
    syncFocus();
    document.addEventListener("fullscreenchange", syncFocus);
    document.addEventListener("visibilitychange", syncFocus);
    return () => {
      document.removeEventListener("fullscreenchange", syncFocus);
      document.removeEventListener("visibilitychange", syncFocus);
      if (ownsFullscreen.current && document.fullscreenElement === document.documentElement)
        void document.exitFullscreen().catch(() => {});
    };
  }, [tournament]);
  const focusBlocked = tournament && (!focus.visible || (focus.supported && !focus.fullscreen));
  async function enterFullscreen() {
    setError("");
    try {
      await document.documentElement.requestFullscreen();
      ownsFullscreen.current = true;
    } catch {
      setError(
        "Your browser blocked fullscreen. Try again or open the tournament in a regular browser tab.",
      );
    }
  }
  const request = useRef(0),
    alive = useRef(true);
  const refresh = useCallback(async () => {
    const ticket = ++request.current;
    try {
      const result = await load({ data: { roomId } });
      if (alive.current && ticket === request.current) {
        setState(result);
        setOffset(Date.now() - result.serverNow);
      }
    } catch (err) {
      if (alive.current) setError(err instanceof Error ? err.message : "The room could not load.");
    }
  }, [load, roomId]);
  useEffect(() => {
    alive.current = true;
    void refresh();
    const timer = setInterval(() => void refresh(), 2000),
      clock = setInterval(() => setNow(Date.now()), 250);
    return () => {
      alive.current = false;
      clearInterval(timer);
      clearInterval(clock);
    };
  }, [refresh]);
  async function action(action: "ready" | "start" | "finish") {
    setBusy(true);
    setError("");
    try {
      await act({ data: { roomId, action } });
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "That action could not be completed.");
    } finally {
      setBusy(false);
    }
  }
  const question = state?.questions[0],
    mine = state?.players.find((player) => player.userId === state.myId);
  const remaining = state
    ? Math.max(0, Math.ceil((state.phase.endsAt - (now - offset)) / 1000))
    : 0;
  const value = question ? (drafts[question.index] ?? state?.answers[question.index] ?? "") : "";
  async function submit(skip = false) {
    if (!question || !state || focusBlocked) return;
    setBusy(true);
    setError("");
    try {
      await save({ data: { roomId, index: question.index, answer: skip ? "" : value } });
      setDrafts((old) => {
        const next = { ...old };
        delete next[question.index];
        return next;
      });
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your answer was not saved. Try again.");
    } finally {
      setBusy(false);
    }
  }
  if (!state)
    return (
      <PageShell kicker="Competitive practice" title="Opening your shared room…">
        <p role={error ? "alert" : undefined}>
          {error || "Checking the server clock and your seat."}
        </p>
        {error && (
          <Link to={returnTo} className="lab-button mt-5">
            Back to the arena
          </Link>
        )}
      </PageShell>
    );
  const results = state.status === "finished",
    waiting = Boolean(mine?.finished && !results);
  if (state.phase.key === "break" && !waiting && !results) {
    return <ExamBreak remaining={remaining} />;
  }
  if (state.mode === "full" && question && !waiting && !results) {
    return (
      <ArenaExam
        key={roomId + ":" + state.phase.key}
        state={state}
        remaining={remaining}
        busy={busy}
        error={error}
        onSave={async (index, answer) => {
          await save({ data: { roomId, index, answer } });
        }}
        onFinish={() => void action("finish")}
      />
    );
  }
  return (
    <PageShell
      kicker={
        tournament
          ? "Preplira tournament"
          : state.mode === "rain"
            ? "Question Rain"
            : "Full-length face-off"
      }
      title={
        results
          ? "Good practice. A new personal best?"
          : state.phase.key === "lobby"
            ? "Your starting line is ready."
            : state.phase.label
      }
      intro={
        tournament
          ? "Work with your team in chat. Every team starts at the scheduled time with the same questions."
          : state.solo
            ? "Solo practice · your credits are still server-verified."
            : "Everyone shares the timer. Question Rain adjusts to each player’s streak."
      }
    >
      {tournament && !results && (
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <Link to="/tournaments" className="lab-button-secondary tournament-focus-exit">
            Exit tournament
          </Link>
          {focus.supported && !focus.fullscreen && (
            <button type="button" className="lab-button" onClick={() => void enterFullscreen()}>
              Enter fullscreen
            </button>
          )}
        </div>
      )}
      <div className="arena-score-strip">
        <div className="flex items-center gap-2 text-sm">
          <Clock3 size={17} />
          <span className="font-mono text-2xl">
            {state.phase.key === "lobby"
              ? state.rainDuration
                ? examTime(state.rainDuration)
                : "READY?"
              : `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`}
          </span>
          <small className="text-[10px] text-muted-foreground">
            {state.phase.key === "countdown"
              ? "until start"
              : state.phase.key === "lobby" && state.rainDuration
                ? "round length"
                : "server clock"}
          </small>
        </div>
        <div className="flex flex-wrap gap-5">
          {state.players.map((player) => (
            <div key={player.userId} className="text-xs">
              <strong>
                {player.name}
                {player.userId === state.myId ? " · you" : ""}
              </strong>
              <p className="mt-1 text-muted-foreground">
                {state.phase.key === "lobby"
                  ? player.ready
                    ? "Ready"
                    : "Not ready"
                  : results || (!tournament && state.mode === "rain")
                    ? `${player.correct} correct · ${player.answered} seen`
                    : `${player.answered} answers saved`}
                {player.finished ? " · finished" : ""}
              </p>
            </div>
          ))}
        </div>
      </div>
      {error && (
        <p role="alert" className="mb-5 rounded-xl bg-tomato/10 p-4 text-sm text-tomato">
          {error}
        </p>
      )}
      {tournament && (state.phase.key === "countdown" || !focusBlocked || results) && (
        <TournamentTeamPanel state={state} />
      )}
      {state.phase.key === "lobby" ? (
        <div className="teacher-panel">
          <h2 className="font-display text-2xl">Invite your group, then get ready.</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            At least two students must join. Once everyone is ready, the host starts a five-second
            countdown.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <span className="rounded-xl bg-butter/20 px-5 py-3 font-mono text-xl">
              {state.joinCode}
            </span>
            <button
              className="lab-button-secondary"
              onClick={() =>
                void navigator.clipboard
                  .writeText(`${window.location.origin}/competitive?invite=${state.joinCode}`)
                  .then(
                    () => setError("Invite link copied."),
                    () => setError(`Share room code ${state.joinCode}.`),
                  )
              }
            >
              <Copy size={14} />
              Copy invite link
            </button>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              disabled={busy || mine?.ready}
              className="lab-button disabled:opacity-40"
              onClick={() => void action("ready")}
            >
              <Check size={15} />
              {mine?.ready ? "You're ready" : "I'm ready"}
            </button>
            {state.hostId === state.myId && (
              <button
                disabled={
                  busy || state.players.length < 2 || state.players.some((player) => !player.ready)
                }
                className="lab-button-secondary disabled:opacity-40"
                onClick={() => void action("start")}
              >
                <Play size={15} />
                Start together
              </button>
            )}
          </div>
        </div>
      ) : state.phase.key === "countdown" ? (
        <div className="teacher-panel py-14 text-center">
          <CloudRain size={40} className="mx-auto text-moss" />
          <h2 className="mt-5 font-display text-5xl">{remaining}</h2>
          <p className="mt-3 text-sm">Settle in. Your shared session is about to begin.</p>
        </div>
      ) : results ? (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {state.players.map((player) => (
              <div key={player.userId} className="teacher-panel">
                <Trophy size={24} className="text-moss" />
                <h2 className="mt-4 font-display text-2xl">{player.name}</h2>
                <p className="mt-3 font-display text-4xl">
                  {player.practiceScore === undefined
                    ? player.correct + " correct"
                    : player.practiceScore + " / 1600"}
                </p>
                {player.practiceScore !== undefined && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    Estimated practice score · {player.correct} correct
                  </p>
                )}
                <p className="mt-2 flex items-center gap-1 text-sm text-moss">
                  <CreditToken className="size-5" /> +{player.creditsAwarded} credits awarded
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {tournament
                    ? "Tournament result"
                    : state.solo
                      ? "Your solo result"
                      : state.players.every((item) => item.correct === player.correct)
                        ? "A shared finish · tie bonus split"
                        : player.correct === Math.max(...state.players.map((item) => item.correct))
                          ? "Winner · well played"
                          : "A useful next step"}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs leading-6 text-muted-foreground">
            Credits respect the shared 100-credit rolling daily cap. Rank titles and practice
            results are not official SAT scores.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to={tournament ? "/tournaments" : returnTo} className="lab-button">
              Back to the arena
              <ArrowRight size={15} />
            </Link>
            <Link to="/rewards" className="lab-button-secondary">
              Explore rewards
            </Link>
          </div>
          <details className="teacher-panel">
            <summary className="cursor-pointer font-display text-2xl">
              Review your submitted questions
            </summary>
            <div className="mt-5 space-y-4">
              {state.review.map((item, index) => (
                <article
                  key={`${item.id}-${index}`}
                  className="rounded-xl border border-line p-4 text-sm leading-7"
                >
                  <strong>
                    {index + 1}. {item.skill}
                  </strong>
                  <p>{item.passage}</p>
                  <p>{item.prompt}</p>
                  <p className="mt-2 text-muted-foreground">
                    Your answer:{" "}
                    {item.picked === ""
                      ? "Skipped"
                      : item.input === "choice"
                        ? item.choices[Number(item.picked)]
                        : item.picked}
                  </p>
                  <p className="text-moss">
                    Correct answer:{" "}
                    {item.input === "choice" ? item.choices[Number(item.answer)] : item.answer}
                  </p>
                  <p className="mt-2">{item.explanation}</p>
                </article>
              ))}
            </div>
          </details>
        </div>
      ) : waiting ? (
        <div className="teacher-panel py-12 text-center">
          <Check size={35} className="mx-auto text-moss" />
          <h2 className="mt-4 font-display text-3xl">Your result is locked.</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            The final result and answer review appear when everyone finishes or the session ends.
          </p>
          <p className="mt-3 text-sm text-moss">+{mine?.creditsAwarded ?? 0} credits so far</p>
        </div>
      ) : focusBlocked ? (
        <section className="teacher-panel" aria-live="polite">
          <h2 className="font-display text-2xl">Questions paused</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {focus.supported
              ? "Return to fullscreen to see the questions. The tournament timer is still running."
              : "Return to the tournament tab. The timer is still running."}
          </p>
        </section>
      ) : question ? (
        <div
          className={
            question.section === "math" && calculator ? "lab-math-workspace is-docked" : ""
          }
        >
          <section className="teacher-panel">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="lab-eyebrow text-moss">
                {question.section === "math" ? "Math" : "Reading & Writing"} · Question{" "}
                {question.index + 1}
              </span>
              {state.mode === "rain" && !tournament && (
                <span className="text-xs text-muted-foreground" aria-live="polite">
                  {state.streak ?? 0} in a row ·{" "}
                  {question.difficulty === "advanced"
                    ? "Hard"
                    : question.difficulty === "standard"
                      ? "Medium"
                      : "Starting level"}
                </span>
              )}
              {question.section === "math" && (
                <button className="lab-button-secondary" onClick={() => setReference(true)}>
                  Formula reference
                </button>
              )}
              {question.section === "math" && (
                <button
                  className="lab-button-secondary"
                  aria-expanded={calculator}
                  onClick={() => setCalculator((old) => !old)}
                >
                  <Calculator size={15} />
                  Desmos
                </button>
              )}
            </div>
            <div
              className={tournament ? "arena-tournament-question" : undefined}
              onCopy={tournament ? (event) => event.preventDefault() : undefined}
              onCut={tournament ? (event) => event.preventDefault() : undefined}
              onContextMenu={tournament ? (event) => event.preventDefault() : undefined}
            >
              {question.passage && (
                <p className="mt-6 whitespace-pre-wrap text-sm leading-8">{question.passage}</p>
              )}
              <h2 className="mt-5 text-lg font-semibold leading-8">
                {question.section === "math"
                  ? formatMathNotation(question.prompt)
                  : question.prompt}
              </h2>
              <GeometryDiagram question={question} />
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void submit();
              }}
              className="mt-5"
            >
              <fieldset disabled={busy || remaining === 0} className="space-y-3">
                <legend className="sr-only">Your answer</legend>
                {question.input === "choice" ? (
                  question.choices.map((choice, index) => (
                    <label
                      key={index}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm leading-7 ${value === String(index) ? "border-moss bg-moss/8" : "border-line"}`}
                    >
                      <input
                        type="radio"
                        name={`arena-answer-${question.index}`}
                        value={index}
                        checked={value === String(index)}
                        onChange={() =>
                          setDrafts((old) => ({ ...old, [question.index]: String(index) }))
                        }
                        className="mt-2 accent-moss"
                      />
                      <span>
                        <strong className="mr-2 font-mono">{"ABCD"[index]}</strong>
                        {question.section === "math" ? formatMathNotation(choice) : choice}
                      </span>
                    </label>
                  ))
                ) : (
                  <label className="block text-sm">
                    Numeric response
                    <input
                      aria-label="Numeric response"
                      className="lab-input mt-2 max-w-sm"
                      maxLength={100}
                      value={value}
                      onChange={(event) =>
                        setDrafts((old) => ({ ...old, [question.index]: event.target.value }))
                      }
                      placeholder="A number or fraction"
                    />
                  </label>
                )}
              </fieldset>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  disabled={busy || !value.trim() || remaining === 0}
                  className="lab-button disabled:opacity-40"
                >
                  {busy ? "Saving…" : "Submit & next"}
                  <ArrowRight size={15} />
                </button>
                {state.mode === "rain" && (
                  <button
                    type="button"
                    disabled={busy || remaining === 0}
                    onClick={() => void submit(true)}
                    className="lab-button-secondary disabled:opacity-40"
                  >
                    Skip question
                  </button>
                )}
              </div>
            </form>
          </section>
          {reference && <FormulaReference onClose={() => setReference(false)} />}
          {question.section === "math" && (
            <CalculatorDock
              open={calculator}
              onClose={() => setCalculator(false)}
              id="arena-calculator"
              storageKey={`sel:arena-desmos:${roomId}`}
              exam
            />
          )}
        </div>
      ) : (
        <div className="teacher-panel">
          <p>
            {tournament
              ? "Your answers are saved. Team results appear when the timer ends."
              : state.mode === "rain"
                ? "You reached the end of this question pool. Finish to lock your result."
                : "Refreshing the next module…"}
          </p>
        </div>
      )}
      {!tournament &&
        !results &&
        state.phase.key !== "lobby" &&
        state.phase.key !== "countdown" &&
        !waiting && (
          <details className="mt-6 text-xs text-muted-foreground">
            <summary className="cursor-pointer">Finish this session early</summary>
            <p className="mt-3">
              This locks your current answers and score. You cannot resume this sitting.
            </p>
            <button
              disabled={busy}
              onClick={() => void action("finish")}
              className="lab-button-secondary mt-3"
            >
              Lock my result
            </button>
          </details>
        )}
    </PageShell>
  );
}

function ArenaExam({
  state,
  remaining,
  busy,
  error,
  onSave,
  onFinish,
}: {
  state: ArenaState;
  remaining: number;
  busy: boolean;
  error: string;
  onSave: (index: number, answer: string) => Promise<void>;
  onFinish: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [local, setLocal] = useState<WorkspaceState>({
    stage: 0,
    modules: {},
    answers: {},
    flags: [],
    excluded: {},
    notes: {},
    highlights: {},
    startedAt: state.startsAt ?? state.id,
  });
  const saved = useRef<Record<string, string>>({});
  const question = state.questions[index]!;
  const [name = state.phase.label, module = ""] = state.phase.label.split(" · ");
  const exam: WorkspaceState = {
    ...local,
    modules: { 0: state.questions },
    answers: {
      ...Object.fromEntries(state.questions.map((q) => [q.id, state.answers[q.index] ?? ""])),
      ...saved.current,
      ...local.answers,
    },
  };
  async function checkpoint() {
    if (busy) throw new Error("Your result is being submitted.");
    const value = exam.answers[question.id] ?? "";
    if (value === (saved.current[question.id] ?? state.answers[question.index] ?? "")) return;
    await onSave(question.index, value);
    saved.current[question.id] = value;
  }

  if (submitted) {
    return (
      <div className="exam-break">
        <div className="exam-accent-rule" />
        <main>
          <h1>
            {name}: {module} submitted
          </h1>
          <p>The next module opens on the shared timer.</p>
          <p className="exam-time">{examTime(remaining)}</p>
        </main>
      </div>
    );
  }
  return (
    <ExamWorkspace
      exam={exam}
      index={index}
      remaining={remaining}
      session={{ name, module, shared: true }}
      error={error}
      onChange={(edit) =>
        setLocal((old) => {
          const next = edit({
            ...old,
            modules: exam.modules,
            answers: { ...exam.answers, ...old.answers },
          });
          return {
            ...next,
            answers: { ...old.answers, [question.id]: next.answers[question.id] ?? "" },
          };
        })
      }
      onNavigate={setIndex}
      onCheckpoint={checkpoint}
      onSubmit={() => (state.phase.key === "math2" ? onFinish() : setSubmitted(true))}
      onExit={onFinish}
    />
  );
}
