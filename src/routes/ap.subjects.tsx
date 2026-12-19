import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import {
  AP_CATEGORIES,
  AP_QUESTIONS,
  AP_SUBJECTS,
  apTone,
  type ApCategory,
} from "@/lib/ap-content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/ap/subjects")({
  head: () => ({
    meta: pageMeta(
      "All AP Subjects: Units and Exam Formats | Preplira",
      "Every AP course with its units, exam format and study tools.",
    ),
  }),
  component: ApSubjects,
});

function detailFor(subject: (typeof AP_SUBJECTS)[number]) {
  const parts: string[] = [];
  if (subject.units.length)
    parts.push(`${subject.units.length} ${(subject.unitLabel ?? "Units").toLowerCase()}`);
  else if (subject.category === "Arts") parts.push("Portfolio");
  if (subject.duration) parts.push(subject.duration);
  if (AP_QUESTIONS[subject.slug]) parts.push("Practice");
  return parts.join(" · ");
}

function ApSubjects() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ApCategory | "All">("All");
  const subjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AP_SUBJECTS.filter(
      (subject) =>
        (category === "All" || subject.category === category) &&
        (!q ||
          subject.name.toLowerCase().includes(q) ||
          subject.units.some((unit) => unit.toLowerCase().includes(q))),
    );
  }, [query, category]);

  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="AP subjects"
          title={`All ${AP_SUBJECTS.length} AP courses`}
          intro="Units, exam formats and a checklist for each course. Search by subject or by a unit name."
        />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Subject group" className="flex flex-wrap gap-2">
            {(["All", ...AP_CATEGORIES] as const).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === item
                    ? "border-tomato bg-tomato text-tomato-ink"
                    : "border-line hover:border-tomato hover:text-tomato"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="relative w-full sm:w-72">
            <span className="sr-only">Search subjects and units</span>
            <Search
              size={16}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search subjects or units"
              className="w-full rounded-full border border-line bg-card py-2.5 pr-4 pl-10 text-sm outline-none focus:border-tomato focus:ring-2 focus:ring-ring/30"
            />
          </label>
        </div>
        {subjects.length ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject, i) => (
              <Link
                key={subject.slug}
                to="/ap/$subject"
                params={{ subject: subject.slug }}
                data-tone={apTone(subject.category)}
                className="track-card track-rise group flex items-center gap-4 px-5 py-4"
                style={{ animationDelay: `${Math.min(i, 12) * 25}ms` }}
              >
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-lg font-semibold leading-tight">
                    AP {subject.name}
                  </h2>
                  <p className="mt-1 truncate font-mono text-xs text-muted-foreground">
                    {detailFor(subject) || subject.category}
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="flex-none text-tomato transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-8 text-sm text-muted-foreground">
            No subjects match “{query}”. Try a course name such as “Biology”.
          </p>
        )}
      </TrackSection>
    </TrackFrame>
  );
}
