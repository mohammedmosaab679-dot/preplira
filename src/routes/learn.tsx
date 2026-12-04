import { pageMeta } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { HubTabs } from "@/components/HubTabs";
import { RuleLab } from "@/components/pages/RuleLab";
import { MathLab } from "@/components/pages/MathLab";
import { Strategies } from "@/components/pages/Strategies";
import { OfficialResources } from "@/components/pages/OfficialResources";
import { LESSONS } from "@/lib/lessons";
import { readCompletedLessons } from "@/lib/lesson-progress";
import { Check, ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
import { VocabularyWorkshop } from "@/components/VocabularyWorkshop";
export const Route = createFileRoute("/learn")({
  component: LearnHub,
  validateSearch: (search: Record<string, unknown>): { view?: string; resource?: string } => ({
    ...(["rules", "math", "resources"].includes(String(search["view"]))
      ? { view: String(search["view"]) }
      : {}),
    ...(search["view"] === "resources" &&
    ["strategies", "official"].includes(String(search["resource"]))
      ? { resource: String(search["resource"]) }
      : {}),
  }),
  head: () => ({
    meta: pageMeta(
      "SAT Reading Tips, Strategies and Lessons | Preplira",
      "Free SAT Reading and Writing lessons and strategies: sentence boundaries, transitions, inference, evidence, cross-text and pacing, with worked examples.",
    ),
  }),
});
function LessonsLibrary() {
  const [complete, setComplete] = useState<string[]>([]),
    [filter, setFilter] = useState("All lessons");
  useEffect(() => {
    setComplete(readCompletedLessons());
  }, []);
  const categories = ["All lessons", "Grammar", "Reading", "Expression", "Strategy", "Math"];
  const shown = LESSONS.filter((lesson) => filter === "All lessons" || lesson.category === filter);
  const next = LESSONS.find((lesson) => !complete.includes(lesson.slug));
  return (
    <PageShell
      embedded
      kicker="The learning library"
      title="Understand it. Then solve it."
      intro="Understand the rule, follow the solving method, then test yourself on fresh examples with every answer explained."
    >
      <div className="mb-8 grid gap-5 rounded-2xl bg-ink p-7 text-paper md:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="lab-eyebrow text-butter">Your SAT foundation</div>
          <h2 className="mt-3 font-display text-2xl">Understand why. Know what to do.</h2>
          <p className="mt-3 max-w-lg text-sm leading-7 text-paper/60">
            From sentence structure to circles: {LESSONS.length} substantial lessons,{" "}
            {LESSONS.length * 2} worked examples, and {LESSONS.length * 2} independent questions.
            Follow the sequence or choose the skill you need.
          </p>
          <Link
            to="/lesson/$slug"
            params={{ slug: next?.slug ?? "boundaries" }}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-butter px-5 py-3 text-xs font-semibold text-ink"
          >
            {complete.length === 0
              ? "Start with sentence boundaries"
              : next
                ? `Continue: ${next.title}`
                : "Revisit sentence boundaries"}
            <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="self-center">
          <div className="mb-3 flex justify-between text-xs">
            <span>
              {complete.filter((s) => LESSONS.some((l) => l.slug === s)).length} of {LESSONS.length}{" "}
              completed
            </span>
            <BookOpen size={15} />
          </div>
          <div className="flex gap-2">
            {LESSONS.map((l) => (
              <span
                key={l.slug}
                className={`h-2 flex-1 rounded-full ${complete.includes(l.slug) ? "bg-butter" : "bg-paper/15"}`}
              />
            ))}
          </div>
        </div>
      </div>
      <details className="lab-resource-section mb-7">
        <summary>
          <span>
            <strong>Word workshop</strong>
            <span>Practice words in context and review them on a schedule.</span>
          </span>
          <span aria-hidden="true">+</span>
        </summary>
        <div className="lab-resource-content">
          <VocabularyWorkshop />
        </div>
      </details>
      <div aria-label="Filter lessons by topic" className="mb-5 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`rounded-full px-4 py-2 text-xs font-semibold ${filter === c ? "bg-ink text-paper" : "border border-line hover:bg-butter/15"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((l) => (
          <Link
            key={l.slug}
            to="/lesson/$slug"
            params={{ slug: l.slug }}
            className="lab-card lab-lift group p-6"
          >
            <div className="flex justify-between">
              <span className="lab-eyebrow text-tomato">{l.category}</span>
              {complete.includes(l.slug) ? (
                <span className="flex items-center gap-1 text-[10px] font-semibold text-moss">
                  <Check size={13} />
                  Complete
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Clock3 size={11} />
                  {l.minutes} min
                </span>
              )}
            </div>
            <h2 className="mt-5 font-display text-2xl leading-tight">{l.title}</h2>
            <p className="mt-3 min-h-20 text-sm leading-7 text-muted-foreground">{l.summary}</p>
            <p className="mt-3 text-[11px] leading-6 text-muted-foreground">{l.focus}</p>
            <div className="mt-4 flex gap-3 text-[10px] font-semibold text-moss">
              <span>2 worked examples</span>
              <span>2 practice questions</span>
            </div>
            <span className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs font-semibold">
              {complete.includes(l.slug) ? "Revisit the lesson" : "Open the lesson"}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}

function LearnHub() {
  const { view = "lessons", resource = "strategies" } = Route.useSearch();
  const title =
    view === "rules"
      ? "See the rule in action."
      : view === "math"
        ? "Make the graph do the work."
        : view === "resources"
          ? "Good resources. One shelf."
          : "Understand it. Then solve it.";
  const intro =
    view === "rules"
      ? "Change a sentence, test a boundary and watch the reasoning change. Build intuition before your next practice set."
      : view === "math"
        ? "Guided Desmos strategies, a free graphing workspace and the formula reference together."
        : view === "resources"
          ? "Test-day strategies and official resources collected in one place. Open what you need."
          : "Clear teaching, repeatable solving methods, and step-by-step examples. Practice independently and learn why every answer is right or wrong.";
  return (
    <PageShell kicker="Learning library" title={title} intro={intro}>
      <HubTabs
        to="/learn"
        active={view}
        label="Learning options"
        items={[
          { value: "lessons", label: "Lessons" },
          { value: "rules", label: "Rule Lab" },
          { value: "math", label: "Math & Desmos" },
          { value: "resources", label: "Resources" },
        ]}
      />
      {view === "rules" ? (
        <RuleLab embedded />
      ) : view === "math" ? (
        <MathLab embedded />
      ) : view === "resources" ? (
        <div className="space-y-4" key={resource}>
          <details className="lab-resource-section" open={resource === "strategies"}>
            <summary>
              <span>
                <strong>Test-day strategies</strong>
                <span>Pacing, reading and avoiding common traps.</span>
              </span>
              <span aria-hidden="true">+</span>
            </summary>
            <div className="lab-resource-content">
              <Strategies embedded />
            </div>
          </details>
          <details className="lab-resource-section" open={resource === "official"}>
            <summary>
              <span>
                <strong>Official SAT resources & dates</strong>
                <span>College Board practice tools and registration information.</span>
              </span>
              <span aria-hidden="true">+</span>
            </summary>
            <div className="lab-resource-content">
              <OfficialResources embedded />
            </div>
          </details>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-5">
            <span className="text-sm text-muted-foreground">
              Looking for the Pro study library?
            </span>
            <Link to="/pro" className="text-xs font-semibold text-tomato">
              Explore Pro · $9.99/month →
            </Link>
          </div>
        </div>
      ) : (
        <LessonsLibrary />
      )}
    </PageShell>
  );
}
