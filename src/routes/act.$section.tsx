import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { QuestionSet } from "@/components/track/QuestionSet";
import { ActWritingStudio } from "@/components/track/ActWritingStudio";
import { ACT_SECTIONS, ACT_TESTS, getActSection } from "@/lib/act-content";
import { NO_INDEX, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/act/$section")({
  beforeLoad: ({ params }) => {
    if (!getActSection(params.section)) throw notFound();
  },
  head: ({ params }) => {
    const section = getActSection(params.section);
    return {
      meta: section
        ? pageMeta(
            `ACT ${section.name}: Format, Strategies and Practice | Preplira`,
            `${section.overview} Free ACT ${section.name} practice with explanations.`,
          )
        : [{ title: "ACT section not found | Preplira" }, NO_INDEX],
    };
  },
  component: ActSectionPage,
});

function ActSectionPage() {
  const { section: id } = Route.useParams();
  const section = getActSection(id)!;
  const [testId, setTestId] = useState<"1" | "2">("1");
  const test = ACT_TESTS.find((item) => item.id === testId)!;
  const questions = section.id === "writing" ? [] : test.sections[section.id];
  const others = ACT_SECTIONS.filter((item) => item.id !== section.id);
  const facts =
    section.id === "writing"
      ? [
          { value: "1 essay", label: "Issue with three perspectives" },
          { value: `${section.minutes} min`, label: "After the multiple-choice tests" },
          { value: "2–12", label: "Reported separately" },
        ]
      : [
          { value: String(section.questions), label: `Questions · ${section.scored} scored` },
          {
            value: `${section.minutes} min`,
            label: `About ${Math.round((section.minutes * 60) / section.questions)} s per question`,
          },
          {
            value: "1–36",
            label: section.optional ? "Counts toward STEM" : "Counts toward the Composite",
          },
        ];
  return (
    <TrackFrame homeTo="/act" tagline="ACT practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          key={section.id}
          kicker={`ACT · ${section.optional ? "Optional test" : "Core test"}`}
          title={section.name}
          intro={section.overview}
          back={{ to: "/act", label: "ACT home" }}
        />
        <dl key={`${section.id}-facts`} className="track-rise mb-8 grid gap-3 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="rounded-2xl border border-line bg-card px-5 py-4">
              <dt className="sr-only">{fact.label}</dt>
              <dd className="font-display text-2xl font-semibold">{fact.value}</dd>
              <dd className="mt-0.5 text-sm text-muted-foreground">{fact.label}</dd>
            </div>
          ))}
        </dl>
        <div className="min-w-0" key={section.id}>
          {section.id === "writing" ? (
            <ActWritingStudio />
          ) : (
            <>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-semibold">Practice set</h2>
                <div
                  role="tablist"
                  aria-label="Question set"
                  className="inline-flex gap-1 rounded-full border border-line bg-card p-1"
                >
                  {ACT_TESTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={item.id === testId}
                      onClick={() => setTestId(item.id)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                        item.id === testId ? "bg-tomato text-tomato-ink" : "hover:bg-accent"
                      }`}
                    >
                      From {item.name}
                    </button>
                  ))}
                </div>
              </div>
              <QuestionSet
                key={`${section.id}-${testId}`}
                questions={questions}
                track="act"
                area={section.id}
                areaLabel={`${test.name} · ${section.name}`}
              />
            </>
          )}
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="track-card p-6">
            <h2 className="font-display text-lg font-semibold">What is tested</h2>
            <ul className="mt-3 grid gap-3">
              {section.categories.map((category) => (
                <li key={category.name} className="text-sm leading-6">
                  <strong className="block">{category.name}</strong>
                  <span className="text-muted-foreground">{category.detail}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="track-card p-6">
            <h2 className="font-display text-lg font-semibold">Strategies</h2>
            <ul className="mt-3 grid gap-2.5">
              {section.strategies.map((tip) => (
                <li key={tip} className="flex gap-2.5 text-sm leading-6">
                  <span
                    className="mt-2 size-1.5 flex-none rounded-full bg-tomato"
                    aria-hidden="true"
                  />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <nav aria-label="Other ACT tests" className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-muted-foreground">Other tests</span>
          {others.map((item) => (
            <Link
              key={item.id}
              to="/act/$section"
              params={{ section: item.id }}
              className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold transition-colors hover:border-tomato hover:text-tomato"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </TrackSection>
    </TrackFrame>
  );
}
