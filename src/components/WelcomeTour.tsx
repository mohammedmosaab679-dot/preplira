import { useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardList,
  Gamepad2,
  GraduationCap,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

const tracks = [
  { id: "english", title: "Reading & Writing", to: "/english", icon: BookOpen },
  { id: "math", title: "Math", to: "/math", icon: Calculator },
  { id: "full", title: "The full SAT", to: "/real-exams", icon: ClipboardList },
] as const;
type Track = (typeof tracks)[number]["id"];

export function BackgroundRain({ arcade }: { arcade: boolean }) {
  return (
    <div
      className={arcade ? "background-rain background-rain--arcade" : "background-rain"}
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

const tourStops = [
  {
    title: "Build your skills",
    body: "Find Reading & Writing drills, vocabulary, and Math practice in their hubs. Use the Question Bank to work on one topic at a time.",
    icon: BookOpen,
  },
  {
    title: "Sit a practice exam",
    body: "Take a free fixed practice test or try a Pro adaptive mock. Review your score and send missed questions to AI Mistake Lab.",
    icon: ClipboardList,
  },
  {
    title: "Know what to study next",
    body: "Track your progress on the dashboard. AI Study Plan helps organize your study time, and the AI Chatbot can explain a problem or give you a hint.",
    icon: LayoutDashboard,
  },
] as const;

export function WelcomeTour({ teacher, onDone }: { teacher: boolean; onDone: () => void }) {
  const firstStop = useRef<HTMLElement>(null);
  const [track, setTrack] = useState<Track>("full");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const stops = [
    ...tourStops,
    teacher
      ? {
          title: "Run your classroom",
          body: "In Teachers Hub, create a course, upload materials, assign homework, post announcements, and host live games for your students.",
          icon: GraduationCap,
        }
      : {
          title: "Enter the arcade",
          body: "Try Question Rain solo, invite friends, or play scheduled team tournaments. Earn credits, climb the ranks, and redeem rewards.",
          icon: Gamepad2,
        },
    ...(teacher
      ? []
      : [
          {
            title: "Keep up with your class",
            body: "In Student Hub you can join available courses, see announcements, ask questions, and turn in homework.",
            icon: GraduationCap,
          },
        ]),
  ];

  async function finish(focus?: Track) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const { error: saveError } = await supabase.auth.updateUser({
        data: { preplira_welcome_done: true, ...(focus && { preplira_study_focus: focus }) },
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

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) void finish();
      }}
    >
      <DialogContent className="welcome-journey flex h-[min(85dvh,48rem)] w-[calc(100%-1rem)] max-w-3xl flex-col gap-0 overflow-hidden rounded-3xl p-0">
        <div
          className="welcome-journey-scroll overflow-y-auto overscroll-contain"
          tabIndex={0}
          aria-label="Preplira tour"
        >
          <header className="welcome-journey-hero px-6 py-12 sm:px-12 sm:py-16">
            <div className="welcome-journey-emblem" aria-hidden="true">
              <Sparkles size={30} />
            </div>
            <DialogTitle className="max-w-lg font-display text-4xl leading-tight sm:text-5xl">
              Everything you need for the SAT is here.
            </DialogTitle>
            <DialogDescription className="mt-3 max-w-md text-base text-inherit opacity-85">
              Welcome to Preplira. Take a quick walk through your study space.
            </DialogDescription>
            <button
              type="button"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-current px-4 py-2 text-sm font-semibold"
              onClick={() => {
                firstStop.current?.focus({ preventScroll: true });
                firstStop.current?.scrollIntoView();
              }}
            >
              Explore Preplira <ArrowDown size={16} aria-hidden="true" />
            </button>
          </header>
          <ol className="welcome-journey-path mx-6 my-7 sm:mx-12">
            {stops.map(({ title, body, icon: Icon }, index) => (
              <li key={title}>
                <section
                  className="welcome-journey-stop"
                  ref={index === 0 ? firstStop : undefined}
                  tabIndex={index === 0 ? -1 : undefined}
                >
                  <div className="welcome-journey-icon">
                    <Icon size={23} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                  </div>
                </section>
              </li>
            ))}
          </ol>
          <section className="border-t border-line px-6 py-7 sm:px-12">
            <h3 className="font-display text-3xl">Customize your experience</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Choose what you want to work on first. We’ll save a shortcut in your workspace.
            </p>
            <fieldset className="mt-4 grid gap-2 sm:grid-cols-3">
              <legend className="sr-only">Study focus</legend>
              {tracks.map(({ id, title, icon: TrackIcon }) => (
                <label
                  key={id}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-line p-3 text-sm font-semibold has-checked:border-primary has-checked:bg-primary/10"
                >
                  <input
                    type="radio"
                    name="study-focus"
                    checked={id === track}
                    onChange={() => setTrack(id)}
                  />
                  <TrackIcon size={16} aria-hidden="true" />
                  {title}
                </label>
              ))}
            </fieldset>
            {error && (
              <p role="alert" className="mt-3 text-sm text-tomato">
                {error}
              </p>
            )}
            <button
              type="button"
              disabled={busy}
              onClick={() => void finish(track)}
              className="lab-button mt-5"
            >
              {busy ? "Saving…" : "Save and enter Preplira"}{" "}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </section>
        </div>
        <footer className="flex justify-end border-t border-line px-6 py-3">
          <button
            type="button"
            disabled={busy}
            onClick={() => void finish()}
            className="text-sm font-semibold underline underline-offset-4"
          >
            Skip tour
          </button>
        </footer>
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
