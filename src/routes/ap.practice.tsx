import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { QuestionSet } from "@/components/track/QuestionSet";
import { AP_BANKS, AP_READY_SUBJECTS } from "@/lib/ap-banks";
import { AP_PRACTICE_SLUGS, AP_QUESTIONS, getApSubject } from "@/lib/ap-content";
import { apUnitTotal, buildApUnitSet, type ApUnit } from "@/lib/ap-units";
import { apSecondsPerQuestion } from "@/lib/ap-forms";
import { pageMeta } from "@/lib/seo";

const SIZES = [5, 10, 15, 20];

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
      "Practice one AP unit at a time with no timer. Original questions with explanations for Calculus, Biology, Chemistry, U.S. History, Psychology and more.",
    ),
  }),
  component: ApPractice,
});

const FIELD =
  "mt-1 block w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-tomato focus-visible:ring-2 focus-visible:ring-ring";

function ApPractice() {
  const { subject, unit: unitNumber } = Route.useSearch();
  const navigate = Route.useNavigate();
  const slug = subject ?? AP_PRACTICE_SLUGS[0]!;
  const [loaded, setLoaded] = useState<{ slug: string; units: ApUnit[] } | null>(null);
  const [failed, setFailed] = useState(false);
  const [set, setSet] = useState(0);
  // null means every question in the unit.
  const [size, setSize] = useState<number | null>(SIZES[0]!);
  const [timed, setTimed] = useState(false);

  useEffect(() => {
    let live = true;
    setFailed(false);
    if (!hasUnits(slug)) return;
    import("@/lib/ap-unit-extra")
      .then((m) => m.apPracticeUnits(slug))
      .then((units) => live && setLoaded({ slug, units }))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [slug]);

  useEffect(() => setSet(0), [slug, unitNumber, size]);

  const units = loaded?.slug === slug ? loaded.units : null;
  const quick = AP_QUESTIONS[slug];
  // A subject without a mixed set opens on its first unit.
  const unit =
    units?.find((u) => u.number === unitNumber) ?? (quick ? undefined : units?.[0]) ?? undefined;
  const questions = useMemo(
    () => (unit ? buildApUnitSet(slug, unit, set, size ?? Infinity) : (quick ?? [])),
    [slug, unit, set, size, quick],
  );
  const total = unit ? apUnitTotal(unit) : 0;
  const sizes = SIZES.filter((n) => n < total);
  const chosen = size && size < total ? size : null;
  const seconds = apSecondsPerQuestion(slug);
  // Rounded to half a minute, at the pace of the real multiple-choice section.
  const limit = Math.max(1, Math.round((questions.length * seconds) / 30)) * 30;
  const waiting = !unit && hasUnits(slug) && !units && !failed && Boolean(unitNumber || !quick);

  const go = (next: { subject: string; unit?: number }) =>
    void navigate({ search: next, resetScroll: false });

  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="AP practice"
          title="Pick a subject. Pick a unit."
          intro="Choose how many questions you want, with or without a timer. Finished sets are saved to Progress."
        />
        <div className="track-card mb-6 grid max-w-3xl gap-4 p-4 sm:grid-cols-2">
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
                onChange={(event) =>
                  go({
                    subject: slug,
                    ...(event.target.value ? { unit: Number(event.target.value) } : {}),
                  })
                }
                className={FIELD}
              >
                {quick && <option value="">All units, quick set</option>}
                {!units && !quick && <option value="">Loading…</option>}
                {units?.map((item) => (
                  <option key={item.number} value={item.number}>
                    {item.name} ({item.written.length + item.templates.length} questions)
                  </option>
                ))}
              </select>
            </label>
          )}
          {unit && (
            <label className="min-w-0 text-sm font-semibold">
              Questions
              <select
                value={chosen ?? ""}
                onChange={(event) => setSize(Number(event.target.value) || null)}
                className={FIELD}
              >
                {sizes.map((n) => (
                  <option key={n} value={n}>
                    {n} questions
                  </option>
                ))}
                <option value="">All {total} questions</option>
              </select>
            </label>
          )}
          <label className="min-w-0 text-sm font-semibold">
            Timer
            <select
              value={timed ? "on" : "off"}
              onChange={(event) => setTimed(event.target.value === "on")}
              className={FIELD}
            >
              <option value="off">No timer, explanation after each question</option>
              <option value="on">Timer, answers at the end</option>
            </select>
          </label>
          {unit && (
            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
              <p className="text-sm text-muted-foreground" aria-live="polite">
                Set {set + 1}
                {(set + 1) * questions.length > total &&
                  (unit.templates.length
                    ? " · includes repeats, with new numbers in the calculation questions"
                    : " · includes repeats")}
              </p>
              <button
                type="button"
                onClick={() => setSet((value) => value + 1)}
                className="rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-tomato hover:text-tomato"
              >
                Next set
              </button>
            </div>
          )}
        </div>
        <div className="max-w-3xl">
          {failed && (
            <p role="alert" className="mb-4 text-sm text-muted-foreground">
              The unit questions did not load. Check your connection and refresh the page.
            </p>
          )}
          {waiting ? (
            <p className="text-sm text-muted-foreground">Loading questions…</p>
          ) : questions.length > 0 ? (
            <QuestionSet
              key={`${slug}-${unit?.number ?? "all"}-${set}-${questions.length}-${timed}`}
              timeLimitSeconds={timed ? limit : undefined}
              questions={questions}
              track="ap"
              area={slug}
              areaLabel={`AP ${nameOf(slug)}${unit ? ` · ${unit.name}` : ""}`}
            />
          ) : null}
        </div>
      </TrackSection>
    </TrackFrame>
  );
}
