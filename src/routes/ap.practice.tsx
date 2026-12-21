import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { QuestionSet } from "@/components/track/QuestionSet";
import { AP_BANKS, AP_READY_SUBJECTS } from "@/lib/ap-banks";
import { AP_PRACTICE_SLUGS, AP_QUESTIONS, getApSubject } from "@/lib/ap-content";
import { apUnits, apUnitSetCount, buildApUnitSet, type ApUnit } from "@/lib/ap-units";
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

  useEffect(() => {
    let live = true;
    setFailed(false);
    if (!hasUnits(slug)) return;
    AP_BANKS[slug]()
      .then((bank) => live && setLoaded({ slug, units: apUnits(bank) }))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [slug]);

  useEffect(() => setSet(0), [slug, unitNumber]);

  const units = loaded?.slug === slug ? loaded.units : null;
  const quick = AP_QUESTIONS[slug];
  // A subject without a mixed set opens on its first unit.
  const unit =
    units?.find((u) => u.number === unitNumber) ?? (quick ? undefined : units?.[0]) ?? undefined;
  const questions = useMemo(
    () => (unit ? buildApUnitSet(slug, unit, set) : (quick ?? [])),
    [slug, unit, set, quick],
  );
  const sets = unit ? apUnitSetCount(slug, unit) : 0;
  const waiting = !unit && hasUnits(slug) && !units && !failed && Boolean(unitNumber || !quick);

  const go = (next: { subject: string; unit?: number }) =>
    void navigate({ search: next, resetScroll: false });

  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="AP practice"
          title="Pick a subject. Pick a unit. No timer."
          intro="Each question is checked as you go with a short explanation. Finished sets are saved to Progress."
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
            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
              <p className="text-sm text-muted-foreground" aria-live="polite">
                Set {(set % sets) + 1} of {sets}
                {set >= sets &&
                  (unit.templates.length
                    ? " · repeat round, with new numbers in the calculation questions"
                    : " · repeat round")}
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
              key={`${slug}-${unit?.number ?? "all"}-${set}`}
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
