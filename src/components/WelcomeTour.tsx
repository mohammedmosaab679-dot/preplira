import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BadgePercent,
  BookOpen,
  Calculator,
  Check,
  ClipboardCheck,
  ClipboardList,
  Flame,
  Gamepad2,
  GraduationCap,
  Megaphone,
  MessageCircle,
  Pause,
  Play,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { markWelcomeSeen } from "@/lib/welcome-tour";
import type { SectionTour } from "./section-tours";

const tracks = [
  { id: "english", title: "Reading & Writing", to: "/english", icon: BookOpen },
  { id: "math", title: "Math", to: "/math", icon: Calculator },
  { id: "full", title: "The full SAT", to: "/real-exams", icon: ClipboardList },
] as const;
type Track = (typeof tracks)[number]["id"];

export function BackgroundRain({ arcade, quiet = false }: { arcade: boolean; quiet?: boolean }) {
  return (
    <div
      className={
        arcade
          ? "background-rain background-rain--arcade"
          : quiet
            ? "background-rain background-rain--quiet"
            : "background-rain"
      }
      aria-hidden="true"
    >
      {[3, 9, 17, 27, 73, 83, 91, 97].map((lane, index) => (
        <span
          key={lane}
          style={
            {
              "--lane": `${lane}%`,
              "--fall-time": `${12 + ((index * 3) % 11)}s`,
              "--fall-delay": `-${2 + ((index * 5) % 17)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

type SceneId =
  | "intro"
  | "skills"
  | "exam"
  | "insight"
  | "arcade"
  | "discount"
  | "streak"
  | "hub"
  | "classroom"
  | "focus";
type Scene = { id: SceneId; kicker: string; title: string; body: string; visual?: ReactNode };

const SCENE_MS = 7000;
const TRANSITION_MS = 950;
const vars = (values: Record<string, string | number>) => values as CSSProperties;

function scenesFor(teacher: boolean): Scene[] {
  return [
    {
      id: "intro",
      kicker: "Welcome to Preplira",
      title: "Everything you need for the SAT is here.",
      body: "Practice, full exams, progress and rewards, together in one place.",
    },
    {
      id: "skills",
      kicker: "Chapter one · Learn",
      title: "Build your skills",
      body: "Open Prep for Reading & Writing, Vocabulary, and Math. Use the Question Bank to work on one topic at a time.",
    },
    {
      id: "exam",
      kicker: "Chapter two · Perform",
      title: "Sit a practice exam",
      body: "Take a free fixed practice test or try a Pro adaptive mock. Review your score and send missed questions to AI Mistake Lab.",
    },
    {
      id: "insight",
      kicker: "Chapter three · Improve",
      title: "Know what to study next",
      body: "Track your progress on the dashboard. AI Study Plan helps organize your study time, and the AI Chatbot can explain a problem or give you a hint.",
    },
    ...(teacher
      ? ([
          {
            id: "classroom",
            kicker: "Chapter four · Teach",
            title: "Run your classroom",
            body: "In Teachers Hub, create a course, upload materials, assign homework, post announcements, and host live games for your students.",
          },
        ] satisfies Scene[])
      : ([
          {
            id: "arcade",
            kicker: "Chapter four · Compete",
            title: "Enter the arcade",
            body: "Open Competitive to play Question Rain, invite friends, or join team tournaments. Earn credits, climb the ranks, and redeem rewards.",
          },
          {
            id: "discount",
            kicker: "Competitive rewards",
            title: "Unlock a Pro discount",
            body: "Tournament credits count toward 10,000 lifetime credits for 50% off Pro. Credit Store crates can also drop Pro discounts directly.",
          },
          {
            id: "streak",
            kicker: "Chapter five · Return",
            title: "Show up. Get rewarded.",
            body: "Log in each day for 5 credits, with 10 more every 7 days in a row and 25 more every 30.",
          },
          {
            id: "hub",
            kicker: "Chapter six · Connect",
            title: "Keep up with your class",
            body: "In Student Hub you can join available courses, see announcements, ask questions, and turn in homework.",
          },
        ] satisfies Scene[])),
    {
      id: "focus",
      kicker: "Your first move",
      title: "Customize your experience",
      body: "Choose what you want to work on first. We’ll save a shortcut in your workspace.",
    },
  ];
}

function SceneVisual({ id }: { id: SceneId }) {
  if (id === "intro")
    return (
      <div className="cv-orbit">
        <i className="cv-ring" />
        <i className="cv-ring cv-ring--mid" />
        <i className="cv-ring cv-ring--inner" />
        <div className="cv-orbit-spin">
          {["Reading & Writing", "Math", "Practice exams", "Arcade"].map((label, n) => (
            <div key={label} className="cv-orbit-arm" style={vars({ "--n": n })}>
              <div className="cv-orbit-seat">
                <span className="cv-chip">{label}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="cv-emblem">
          <Sparkles size={44} />
        </div>
      </div>
    );
  if (id === "skills")
    return (
      <div className="cv-fan">
        <article className="cv-card" style={vars({ "--i": 0 })}>
          <BookOpen size={20} />
          <b>English Hub</b>
          <p className="cv-sentence">
            <i />
            <mark>precise</mark>
            <i />
          </p>
          <span className="cv-line" />
          <span className="cv-line cv-line--short" />
        </article>
        <article className="cv-card" style={vars({ "--i": 1 })}>
          <Calculator size={20} />
          <b>Math Hub</b>
          <svg viewBox="0 0 160 88">
            <path className="cv-axis" d="M8 70H152M80 6V84" />
            <path className="cv-draw" d="M26 10C50 110 110 110 134 10" pathLength={1} />
          </svg>
        </article>
        <article className="cv-card" style={vars({ "--i": 2 })}>
          <ClipboardList size={20} />
          <b>Question Bank</b>
          <div className="cv-tags">
            {["Algebra", "Grammar", "Data", "Geometry"].map((tag, i) => (
              <span key={tag} style={vars({ "--i": i })}>
                {tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    );
  if (id === "exam")
    return (
      <div className="cv-window">
        <header>
          <span>Module 1</span>
          <strong className="cv-clock">
            32:<span className="cv-clock-roll">00</span>
          </strong>
        </header>
        <div className="cv-module-bar">
          <i />
        </div>
        <span className="cv-line" />
        <span className="cv-line" />
        <span className="cv-line cv-line--short" />
        <ol>
          {["A", "B", "C", "D"].map((letter, i) => (
            <li key={letter} style={vars({ "--i": i })} className={i === 2 ? "is-picked" : ""}>
              <b>{letter}</b>
              <span className="cv-line" />
              {i === 2 && <Check size={16} />}
            </li>
          ))}
        </ol>
      </div>
    );
  if (id === "insight")
    return (
      <div className="cv-insight">
        <div className="cv-chart">
          <small>Your progress</small>
          <svg viewBox="0 0 320 150">
            <path className="cv-grid" d="M0 30H320M0 75H320M0 120H320" />
            <path className="cv-area" d="M6 130L66 112L126 118L186 78L246 62L314 22V150H6Z" />
            <path
              className="cv-draw"
              d="M6 130L66 112L126 118L186 78L246 62L314 22"
              pathLength={1}
            />
            <circle className="cv-peak" cx="314" cy="22" r="6" />
          </svg>
        </div>
        <div className="cv-bubble">
          <MessageCircle size={17} />
          <span>
            <b>AI Chatbot</b>
            Want a hint first?
          </span>
        </div>
        <div className="cv-plan">
          <ClipboardCheck size={17} />
          <span>
            <b>AI Study Plan</b>
            Today’s focus is ready
          </span>
        </div>
      </div>
    );
  if (id === "arcade")
    return (
      <div className="cv-arcade">
        <header>
          <span>
            <Gamepad2 size={17} /> Question Rain
          </span>
          <b>
            <Trophy size={15} /> Climb the ranks
          </b>
        </header>
        {[0, 1, 2, 3, 4].map((lane) => (
          <i key={lane} className="cv-block" style={vars({ "--lane": lane })}>
            {["A", "C", "B", "D", "A"][lane]}
          </i>
        ))}
        <div className="cv-catcher" />
      </div>
    );
  if (id === "streak")
    return (
      <div className="cv-streak">
        <div className="cv-flame">
          <Flame size={68} />
        </div>
        <div className="cv-days">
          {[1, 2, 3, 4, 5, 6, 7].map((day) => (
            <span key={day} style={vars({ "--i": day })}>
              {day}
            </span>
          ))}
        </div>
        <div className="cv-rewards">
          <span>
            <b>+5</b> every day
          </span>
          <span>
            <b>+10</b> every 7
          </span>
          <span>
            <b>+25</b> every 30
          </span>
        </div>
      </div>
    );
  const items =
    id === "classroom"
      ? ([
          [GraduationCap, "Create a course", "Materials uploaded"],
          [ClipboardCheck, "Assign homework", "Ready for students"],
          [Gamepad2, "Host a live game", "Your class is invited"],
        ] as const)
      : id === "discount"
        ? ([
            [Trophy, "Tournament events", "Earn credits toward your goal"],
            [Gamepad2, "Credit Store crates", "Find Pro discounts in drops"],
            [BadgePercent, "10,000 lifetime credits", "Unlock 50% off Pro"],
          ] as const)
        : ([
            [Megaphone, "New announcement", "From your teacher"],
            [ClipboardCheck, "Homework", "Ready to turn in"],
            [Users, "Class questions", "Ask and get answers"],
          ] as const);
  return (
    <div className="cv-feed">
      {items.map(([Icon, title, detail], i) => (
        <article key={title} style={vars({ "--i": i })}>
          <span>
            <Icon size={20} />
          </span>
          <div>
            <b>{title}</b>
            <small>{detail}</small>
          </div>
        </article>
      ))}
    </div>
  );
}

function SceneTitle({ text }: { text: string }) {
  return (
    <h2 className="cinema-title">
      {text.split(" ").map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="cinema-word">
            <span style={vars({ "--i": i })}>{word}</span>
          </span>{" "}
        </Fragment>
      ))}
    </h2>
  );
}

export function WelcomeTour({
  teacher,
  guest = false,
  section,
  onDone,
}: {
  teacher: boolean;
  guest?: boolean;
  /** The ACT or AP tour, shown in place of the SAT one. */
  section?: SectionTour;
  onDone: () => void;
}) {
  const scenes = useMemo<readonly Scene[]>(
    () => section?.scenes ?? scenesFor(teacher),
    [section, teacher],
  );
  const reducedMotion = useRef(
    typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  ).current;
  const primaryButton = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [playing, setPlaying] = useState(!reducedMotion);
  const [track, setTrack] = useState<Track>("full");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const lastIndex = scenes.length - 1;
  const onLastScene = index === lastIndex;
  const scene = scenes[index]!;

  useEffect(() => {
    if (leaving === null) return undefined;
    const timer = window.setTimeout(() => setLeaving(null), reducedMotion ? 0 : TRANSITION_MS);
    return () => window.clearTimeout(timer);
  }, [leaving, index, reducedMotion]);

  function goTo(next: number) {
    if (next === index || next < 0 || next > lastIndex) return;
    setDirection(next > index ? 1 : -1);
    setLeaving(index);
    setIndex(next);
    setError("");
  }

  async function finish(focus?: Track) {
    if (busy) return;
    if (section) return onDone();
    markWelcomeSeen();
    // A visitor without an account has nowhere to save the choice.
    if (guest) return onDone();
    setBusy(true);
    setError("");
    try {
      const { error: saveError } = await supabase.auth.updateUser({
        data: {
          preplira_welcome_done: true,
          preplira_section_tours: true,
          ...(focus && { preplira_study_focus: focus }),
        },
      });
      if (saveError && focus) throw saveError;
      onDone();
    } catch {
      if (focus)
        setError("Couldn’t save your focus. Try again or skip the tour to enter Preplira.");
      else onDone();
    } finally {
      setBusy(false);
    }
  }

  function renderScene(position: number, active: boolean) {
    const current = scenes[position]!;
    return (
      <section
        key={position}
        aria-hidden={active ? undefined : true}
        className={`cinema-scene cinema-scene--${current.id} ${active ? "is-active" : "is-leaving"}`}
      >
        <div className="cinema-sky" />
        <div className="cinema-copy">
          <p className="cinema-kicker">{current.kicker}</p>
          <SceneTitle text={current.title} />
          <p className="cinema-body">{current.body}</p>
          {current.id === "focus" && (
            <>
              <fieldset className="cinema-tracks">
                <legend className="sr-only">Study focus</legend>
                {tracks.map(({ id, title, icon: Icon }, i) => (
                  <label key={id} style={vars({ "--i": i })}>
                    <input
                      type="radio"
                      name={active ? "study-focus" : "study-focus-leaving"}
                      checked={id === track}
                      disabled={!active}
                      onChange={() => setTrack(id)}
                    />
                    <Icon size={22} aria-hidden="true" />
                    <span>{title}</span>
                    <Check className="cinema-track-check" size={16} aria-hidden="true" />
                  </label>
                ))}
              </fieldset>
              {active && error && (
                <p role="alert" className="cinema-error">
                  {error}
                </p>
              )}
            </>
          )}
        </div>
        {current.id !== "focus" && (
          <div className="cinema-visual" aria-hidden="true">
            {current.visual ?? <SceneVisual id={current.id} />}
          </div>
        )}
      </section>
    );
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) void finish();
      }}
    >
      <DialogContent
        className="cinema left-0 top-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none border-0 bg-transparent p-0 sm:rounded-none"
        data-direction={direction > 0 ? "forward" : "back"}
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          primaryButton.current?.focus({ preventScroll: true });
        }}
        onKeyDown={(event) => {
          if (event.target instanceof HTMLInputElement) return;
          if (event.key === "ArrowRight") goTo(index + 1);
          if (event.key === "ArrowLeft") goTo(index - 1);
        }}
      >
        <DialogTitle className="sr-only">{section?.name ?? "Welcome to Preplira"}</DialogTitle>
        <DialogDescription className="sr-only">
          A short guided tour. Use Next and Back, or pause it at any time.
        </DialogDescription>

        <nav className="cinema-progress" aria-label="Tour scenes">
          {scenes.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Scene ${i + 1}: ${item.title}`}
              aria-current={i === index ? "step" : undefined}
              onClick={() => goTo(i)}
            >
              <span
                key={i === index ? `active-${index}` : "idle"}
                className={i < index ? "is-done" : i === index ? "is-running" : ""}
                style={vars({
                  "--scene-ms": `${SCENE_MS}ms`,
                  "--play": playing ? "running" : "paused",
                })}
                onAnimationEnd={(event) => {
                  if (i === index && !onLastScene && event.animationName === "cinema-progress-fill")
                    goTo(index + 1);
                }}
              />
            </button>
          ))}
        </nav>

        <div
          className="cinema-stage"
          aria-live={playing && !onLastScene ? "off" : "polite"}
          onPointerDown={(event) => {
            swipeStart.current = event.pointerType === "touch" ? event.clientX : null;
          }}
          onPointerUp={(event) => {
            if (swipeStart.current === null) return;
            const distance = event.clientX - swipeStart.current;
            swipeStart.current = null;
            if (Math.abs(distance) > 56) goTo(index + (distance < 0 ? 1 : -1));
          }}
        >
          {leaving !== null && renderScene(leaving, false)}
          {renderScene(index, true)}
          <div className="cinema-flare" key={`flare-${index}`} aria-hidden="true" />
        </div>

        <i className="cinema-grain" aria-hidden="true" />
        <i className="cinema-bar cinema-bar--top" aria-hidden="true" />
        <i className="cinema-bar cinema-bar--bottom" aria-hidden="true" />

        <footer className="cinema-controls">
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <button
              type="button"
              className="cinema-skip"
              disabled={busy}
              onClick={() => void finish()}
            >
              Skip tour
            </button>
          </div>
          <span className="cinema-count" aria-hidden="true">
            {String(index + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}
          </span>
          <div className="cinema-actions">
            <button
              type="button"
              className="cinema-round"
              aria-label="Back"
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            {!onLastScene && !reducedMotion && (
              <button
                type="button"
                className="cinema-round"
                aria-label={playing ? "Pause tour" : "Play tour"}
                onClick={() => setPlaying((value) => !value)}
              >
                {playing ? (
                  <Pause size={17} aria-hidden="true" />
                ) : (
                  <Play size={17} aria-hidden="true" />
                )}
              </button>
            )}
            <button
              ref={primaryButton}
              type="button"
              className="cinema-primary"
              disabled={busy}
              onClick={() => {
                if (!onLastScene) goTo(index + 1);
                else if (leaving === null) void finish(track);
              }}
            >
              {!onLastScene
                ? "Next"
                : (section?.done ?? (busy ? "Saving…" : "Save and enter Preplira"))}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </footer>
        <span className="sr-only">{scene.title}</span>
      </DialogContent>
    </Dialog>
  );
}
export function StudyFocusShortcut() {
  const { user } = useAuth();
  const focus = tracks.find(({ id }) => id === user?.user_metadata?.["preplira_study_focus"]);
  if (!focus) return null;
  return (
    <Link to={focus.to} className="lab-card mb-5 flex items-center gap-3 p-4 font-semibold">
      <focus.icon size={20} aria-hidden="true" />
      <span className="flex-1">
        Continue with {focus.title === "The full SAT" ? "a full practice test" : focus.title}
      </span>
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}
