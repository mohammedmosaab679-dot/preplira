import {
  ArrowLeft,
  ArrowRight,
  BadgePercent,
  BookOpen,
  ClipboardList,
  CloudLightning,
  Gift,
  Sparkles,
  Swords,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";

const competitiveScenes = [
  {
    title: "Welcome to the arena",
    body: "Play solo, invite friends to a room, or face off in a timed full-length exam. Correct answers earn credits.",
    icon: Swords,
    theme: "arcade",
  },
  {
    title: "Play Question Rain",
    body: "Pick a round length and solve as many questions as you can. Correct streaks bring harder questions.",
    icon: CloudLightning,
    theme: "skills",
  },
  {
    title: "Enter a tournament",
    body: "Check the Cairo-time schedule for duos, trios, and squads. Registration opens 20 minutes before the round.",
    icon: Trophy,
    theme: "streak",
  },
  {
    title: "Climb the ranks",
    body: "Your lifetime credits move you up the rank ladder. Spend your balance in the Credit Store and find your free daily wheel there.",
    icon: Gift,
    theme: "hub",
  },
  {
    title: "Unlock a Pro discount",
    body: "Earn credits at tournament events to reach 10,000 lifetime credits for 50% off Pro, or open Credit Store crates for a chance at a Pro discount.",
    icon: BadgePercent,
    theme: "discount",
  },
] as const;

const prepScenes = [
  {
    title: "Find your study tools",
    body: "Open Prep to find English, Vocabulary, Math, Practice, and Exams. Your Dashboard keeps your progress and study shortcuts together.",
    icon: BookOpen,
    theme: "skills",
  },
  {
    title: "Practice one skill at a time",
    body: "Use Daily Training or filter the Question Bank by subject, topic, and difficulty. Save questions you want to review again.",
    icon: Sparkles,
    theme: "insight",
  },
  {
    title: "Try a timed exam",
    body: "Open Exams for full-length or subject-specific practice, then review the questions you missed. Prep also has AI tools for study planning and reviewing mistakes.",
    icon: ClipboardList,
    theme: "exam",
  },
] as const;

export function SectionTour({
  section,
  onDone,
  onSkipAll,
}: {
  section: "prep" | "competitive";
  onDone: () => void;
  onSkipAll: () => void;
}) {
  const prep = section === "prep";
  const label = prep ? "Prep" : "Competitive";
  const scenes = prep ? prepScenes : competitiveScenes;
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [direction, setDirection] = useState("forward");
  useEffect(() => {
    if (previous === null) return;
    const timer = window.setTimeout(() => setPrevious(null), 950);
    return () => window.clearTimeout(timer);
  }, [previous, current]);

  function go(index: number) {
    if (index < 0 || index >= scenes.length || index === current) return;
    setPrevious(current);
    setDirection(index > current ? "forward" : "back");
    setCurrent(index);
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onDone();
      }}
    >
      <DialogContent
        className="cinema competitive-tour left-0 top-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none border-0 bg-transparent p-0 sm:rounded-none"
        data-direction={direction}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") go(current + 1);
          if (event.key === "ArrowLeft") go(current - 1);
        }}
      >
        <DialogTitle className="sr-only">{label} tour</DialogTitle>
        <DialogDescription className="sr-only">
          Use Back and Next to explore. You can skip the tour any time.
        </DialogDescription>
        <nav className="cinema-progress" aria-label={`${label} tour scenes`}>
          {scenes.map((scene, index) => (
            <button
              type="button"
              key={scene.title}
              aria-label={scene.title}
              aria-current={index === current ? "step" : undefined}
              onClick={() => go(index)}
            >
              <span className={index <= current ? "is-done" : ""} />
            </button>
          ))}
        </nav>
        <div className="cinema-stage" aria-live="polite">
          {(previous === null ? [current] : [previous, current]).map((index) => {
            const scene = scenes[index]!;
            return (
              <section
                key={scene.title}
                aria-hidden={index !== current || undefined}
                className={`cinema-scene cinema-scene--${scene.theme} ${index === current ? "is-active" : "is-leaving"}`}
              >
                <div className="cinema-sky" />
                <div className="cinema-copy">
                  <p className="cinema-kicker">{label}</p>
                  <h2 className="cinema-title">{scene.title}</h2>
                  <p className="cinema-body">{scene.body}</p>
                </div>
                <div className="cinema-visual" aria-hidden="true">
                  <div className="competitive-tour-symbol">
                    <scene.icon strokeWidth={1.25} />
                  </div>
                </div>
              </section>
            );
          })}
        </div>
        <i className="cinema-grain" aria-hidden="true" />
        <footer className="cinema-controls">
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <button type="button" className="cinema-skip" onClick={onDone}>
              Skip tour
            </button>
            <button type="button" className="cinema-skip" onClick={onSkipAll}>
              Skip all tours
            </button>
          </div>
          <span className="cinema-count">
            {current + 1} / {scenes.length}
          </span>
          <div className="cinema-actions">
            <button
              type="button"
              className="cinema-round"
              aria-label="Back"
              disabled={current === 0}
              onClick={() => go(current - 1)}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              className="cinema-primary"
              onClick={() => (current === scenes.length - 1 ? onDone() : go(current + 1))}
            >
              {current === scenes.length - 1
                ? prep
                  ? "Start studying"
                  : "Enter the arena"
                : "Next"}{" "}
              <ArrowRight size={17} />
            </button>
          </div>
        </footer>
      </DialogContent>
    </Dialog>
  );
}
