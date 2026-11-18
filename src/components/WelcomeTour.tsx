import { useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Calculator, ClipboardList, Sparkles, Target } from "lucide-react";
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

export function WelcomeTour({ pathname }: { pathname: string }) {
  const { user } = useAuth();
  if (
    !user ||
    typeof user.user_metadata?.["username"] !== "string" ||
    user.user_metadata?.["preplira_welcome_done"] ||
    !["/home", "/dashboard", "/teacher"].includes(pathname)
  )
    return null;

  return <WelcomeDialog key={user.id} />;
}

function WelcomeDialog() {
  const [step, setStep] = useState(0);
  const [track, setTrack] = useState<Track>("full");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [closed, setClosed] = useState(false);
  const slides = [
    {
      title: "Everything you need for the SAT is here.",
      description:
        "Welcome to Preplira. Open a practice test, sharpen one skill at a time, or challenge yourself in Question Rain.",
      icon: Sparkles,
    },
    {
      title: "Practice. Review. Get better.",
      description:
        "Find practice sets in the English and Math hubs, try a timed mock exam, and send missed questions to AI Mistake Lab to review.",
      icon: Target,
    },
    {
      title: "Customize your experience",
      description: "Choose your starting focus. We’ll save a shortcut to it on your dashboard.",
      icon: BookOpen,
    },
  ] as const;
  const slide = slides[step] ?? slides[0];
  const Icon = slide.icon;

  async function finish(focus?: Track) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const { error: saveError } = await supabase.auth.updateUser({
        data: { preplira_welcome_done: true, ...(focus && { preplira_study_focus: focus }) },
      });
      if (saveError) throw saveError;
      setClosed(true);
    } catch {
      setError("Couldn’t save your choice. Try again, or close the tour for now.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog
      open={!closed}
      onOpenChange={(open) => {
        if (open || busy) return;
        if (error) setClosed(true);
        else void finish();
      }}
    >
      <DialogContent className="welcome-tour max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl p-5 sm:p-7">
        <div key={step} className="welcome-tour-slide grid gap-4">
          <div className="welcome-tour-art" aria-hidden="true">
            <BookOpen size={28} />
            <Icon size={44} />
            <Sparkles size={25} />
          </div>
          <div className="flex items-center gap-2" aria-label={`Step ${step + 1} of 3`}>
            {slides.map(({ title }, index) => (
              <span
                key={title}
                className={`h-1.5 rounded-full ${index === step ? "w-8 bg-primary" : "w-4 bg-muted-foreground/30"}`}
              />
            ))}
          </div>
          <div aria-live="polite">
            <DialogTitle className="font-display text-3xl leading-tight">{slide.title}</DialogTitle>
            <DialogDescription className="mt-2 leading-relaxed">
              {slide.description}
            </DialogDescription>
          </div>
          {step === 2 && (
            <fieldset className="grid gap-2">
              <legend className="sr-only">Study focus</legend>
              {tracks.map(({ id, title, icon: TrackIcon }) => (
                <label
                  key={id}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-line p-3 text-sm font-semibold has-checked:border-primary has-checked:bg-primary/10"
                >
                  <input
                    type="radio"
                    name="study-focus"
                    checked={id === track}
                    onChange={() => setTrack(id)}
                  />
                  <TrackIcon size={18} aria-hidden="true" />
                  {title}
                </label>
              ))}
            </fieldset>
          )}
        </div>
        {error && (
          <p role="alert" className="text-sm text-tomato">
            {error}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={() => void finish()}
            className="text-sm font-medium text-muted-foreground underline underline-offset-4"
          >
            Skip tour
          </button>
          <div className="flex items-center gap-3">
            {step > 0 && (
              <button
                type="button"
                disabled={busy}
                onClick={() => setStep(step - 1)}
                className="text-sm font-medium"
              >
                Back
              </button>
            )}
            <button
              type="button"
              disabled={busy}
              onClick={() => (step < 2 ? setStep(step + 1) : void finish(track))}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              {busy ? "Saving…" : step === 2 ? "Save my focus" : "Continue"}{" "}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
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
