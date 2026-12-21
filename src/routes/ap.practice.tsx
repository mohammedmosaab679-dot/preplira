import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { QuestionSet } from "@/components/track/QuestionSet";
import { AP_BANKS, AP_READY_SUBJECTS } from "@/lib/ap-banks";
import { AP_PRACTICE_SLUGS, AP_QUESTIONS, getApSubject } from "@/lib/ap-content";
import { apAllUnits, apUnitTotal, buildApUnitSet, type ApUnit } from "@/lib/ap-units";
import { apPracticeSeconds } from "@/lib/ap-forms";
import { pageMeta } from "@/lib/seo";

type ApSlug = keyof typeof AP_BANKS;

const nameOf = (slug: string) => getApSubject(slug)?.name ?? slug;
const SUBJECTS = [...new Set<string>([...AP_READY_SUBJECTS, ...AP_PRACTICE_SLUGS])].sort((a, b) =>
  nameOf(a).localeCompare(nameOf(b)),
);
const hasUnits = (slug: string): slug is ApSlug => AP_READY_SUBJECTS.some((s) => s === slug);

export const Route = createFileRoute("/ap/practice")({
  validateSearch: (search: Record<string, unknown>): { subject?: string; unit?: number } => {
    const unit = Number(search["unit"]);
    return {
      ...(SUBJECTS.includes(search["subject"] as string)
        ? { subject: search["subject"] as string }
        : {}),
      ...(Number.isInteger(unit) && unit >= 1 && unit <= 12 ? { unit } : {}),
    };
  },
  head: () => ({
    meta: pageMeta(
      "AP Practice Questions by Unit | Preplira",
      "Practice one AP unit at a time, with or without a timer. Original questions with explanations for Calculus, Biology, Chemistry, U.S. History, Psychology and more.",
    ),
  }),
  component: ApPractice,
});

const FIELD =
  "mt-1 block w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-tomato focus-visible:ring-2 focus-visible:ring-ring";

const SIZES = [5, 10, 15, 20];

type Session = {
  slug: string;
  unit: ApUnit | null;
  size: number;
  timed: boolean;
  correction: boolean;
};

const Pill = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
      active
        ? "border-tomato bg-tomato text-tomato-ink"
        : "border-line bg-card hover:border-tomato hover:text-tomato"
    }`}
  >
    {children}
  </button>
);

function ApPractice() {
  const { subject, unit: unitNumber } = Route.useSearch();
  const navigate = Route.useNavigate();
  const slug = subject ?? SUBJECTS[0]!;
  const [loaded, setLoaded] = useState<{ slug: string; units: ApUnit[] } | null>(null);
  const [failed, setFailed] = useState(false);
  const [preset, setPreset] = useState<number | "all" | "custom">(5);
  const [custom, setCustom] = useState("");
  const [timed, setTimed] = useState(false);
  const [correction, setCorrection] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [set, setSet] = useState(0);

  useEffect(() => {
    let live = true;
    setFailed(false);
    if (!hasUnits(slug)) return;
    import("@/lib/ap-unit-extra")
      .then((m) => m.apPracticeUnits(slug))
      .then((units) => live && setLoaded({ slug, units: [apAllUnits(units), ...units] }))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [slug]);

  // Another subject or unit in the address, such as the back button, returns to the choices.
  useEffect(() => setSession(null), [slug, unitNumber]);

  const units = loaded?.slug === slug ? loaded.units : null;
  const quick = hasUnits(slug) ? undefined : AP_QUESTIONS[slug];
  const unit = units?.find((u) => u.number === unitNumber) ?? units?.[0] ?? null;
  const total = unit ? apUnitTotal(unit) : (quick?.length ?? 0);
  const sizes = SIZES.filter((n) => n < total);
  const typed = Number(custom);
  const customOk = Number.isInteger(typed) && typed >= 1 && typed <= total;
  const size =
    preset === "custom"
      ? customOk
        ? typed
        : 0
      : preset === "all"
        ? total
        : Math.min(preset, total);
  const limit = apPracticeSeconds(slug, size);

  const questions = useMemo(() => {
    if (!session) return [];
    if (session.unit) return buildApUnitSet(session.slug, session.unit, set, session.size);
    return (AP_QUESTIONS[session.slug] ?? []).slice(0, session.size);
  }, [session, set]);

  const go = (next: { subject: string; unit?: number }) =>
    void navigate({ search: next, resetScroll: false });
  const start = () => {
    setSet(0);
    setSession({ slug, unit, size, timed, correction });
    window.scrollTo({ top: 0 });
  };

  if (session) {
    const label = `AP ${nameOf(session.slug)}${session.unit ? ` · ${session.unit.name}` : ""}`;
    const all = session.unit ? apUnitTotal(session.unit) : session.size;
    return (
      <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
        <TrackSection>
          <div className="mb-5 flex max-w-3xl flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-semibold">{label}</h1>
              <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
                Set {set + 1} · {questions.length} question{questions.length === 1 ? "" : "s"} ·{" "}
                {session.timed ? "Timer" : "No timer"} ·{" "}
                {session.correction ? "Correction on" : "Correction off"}
                {(set + 1) * questions.length > all && " · includes repeats"}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setSession(null)} className={SECONDARY}>
                Change choices
              </button>
              {session.unit && (
                <button type="button" onClick={() => setSet((n) => n + 1)} className={SECONDARY}>
                  Next set
                </button>
              )}
            </div>
          </div>
          <div className="max-w-3xl">
            <QuestionSet
              key={set}
              questions={questions}
              track="ap"
              area={session.slug}
              areaLabel={label}
              practice
              correction={session.correction}
              timeLimitSeconds={
                session.timed ? apPracticeSeconds(session.slug, questions.length) : undefined
              }
            />
          </div>
        </TrackSection>
      </TrackFrame>
    );
  }

  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="AP practice"
          title="Practice one unit at a time."
          intro="Short practice sets, not full exams. Choose what you want to work on and press Start."
        />
        <form
          className="track-card grid max-w-3xl gap-6 p-5 md:p-6"
          onSubmit={(event) => {
            event.preventDefault();
            if (size) start();
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="min-w-0 text-sm font-semibold">
              Subject
              <select
                value={slug}
                onChange={(event) => go({ subject: event.target.value })}
                className={FIELD}
              >
                {SUBJECTS.map((item) => (
                  <option key={item} value={item}>
                    AP {nameOf(item)}
                  </option>
                ))}
              </select>
            </label>
            {hasUnits(slug) && (
              <label className="min-w-0 text-sm font-semibold">
                Unit
                <select
                  value={unit?.number ?? ""}
                  disabled={!units}
                  onChange={(event) => go({ subject: slug, unit: Number(event.target.value) })}
                  className={FIELD}
                >
                  {!units && <option value="">{failed ? "Not available" : "Loading…"}</option>}
                  {units?.map((item) => (
                    <option key={item.number} value={item.number}>
                      {item.name} ({apUnitTotal(item)} questions)
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
          <fieldset>
            <legend className="text-sm font-semibold">How many questions?</legend>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {sizes.map((n) => (
                <Pill key={n} active={preset === n} onClick={() => setPreset(n)}>
                  {n}
                </Pill>
              ))}
              <Pill
                active={preset === "all" || (typeof preset === "number" && preset >= total)}
                onClick={() => setPreset("all")}
              >
                All{total ? ` ${total}` : ""}
              </Pill>
              <Pill active={preset === "custom"} onClick={() => setPreset("custom")}>
                Custom
              </Pill>
              {preset === "custom" && (
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={total || undefined}
                  step={1}
                  autoFocus
                  value={custom}
                  onChange={(event) => setCustom(event.target.value)}
                  aria-label="Number of questions"
                  aria-describedby="ap-custom-help"
                  placeholder={`1–${total}`}
                  className="w-24 rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-tomato focus-visible:ring-2 focus-visible:ring-ring"
                />
              )}
            </div>
            {preset === "custom" && (
              <p id="ap-custom-help" className="mt-2 text-sm text-muted-foreground">
                Type a number from 1 to {total}.
              </p>
            )}
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold">Timer</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              <Pill active={!timed} onClick={() => setTimed(false)}>
                No timer
              </Pill>
              <Pill active={timed} onClick={() => setTimed(true)}>
                Timer
              </Pill>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {timed
                ? `${size ? `${Math.floor(limit / 60)}:${String(limit % 60).padStart(2, "0")} for this set, at real exam pace. ` : ""}You can pause it and keep the question open.`
                : "Take as long as you need."}
            </p>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold">Correction</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              <Pill active={correction} onClick={() => setCorrection(true)}>
                Correction on
              </Pill>
              <Pill active={!correction} onClick={() => setCorrection(false)}>
                Correction off
              </Pill>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {correction
                ? "You see the right answer and an explanation after each question."
                : "Nothing is marked while you work. Your score and the explanations come after you submit."}
            </p>
          </fieldset>
          {failed && (
            <p role="alert" className="text-sm text-muted-foreground">
              The unit questions did not load. Check your connection and refresh the page.
            </p>
          )}
          <button
            type="submit"
            disabled={!size}
            className="justify-self-start rounded-full bg-tomato px-7 py-3 text-sm font-semibold text-tomato-ink transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            {hasUnits(slug) && !units && !failed ? "Loading…" : "Start practice"}
          </button>
        </form>
      </TrackSection>
    </TrackFrame>
  );
}

const SECONDARY =
  "rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-tomato hover:text-tomato";
