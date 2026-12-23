import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { AP_READY_SUBJECTS } from "@/lib/ap-banks";
import { QuestionSet } from "@/components/track/QuestionSet";
import { UnitChecklist } from "@/components/track/UnitChecklist";
import { AP_QUESTIONS, AP_SUBJECTS, getApSubject } from "@/lib/ap-content";
import { NO_INDEX, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/ap/$subject")({
  beforeLoad: ({ params }) => {
    if (!getApSubject(params.subject)) throw notFound();
  },
  head: ({ params }) => {
    const subject = getApSubject(params.subject);
    return {
      meta: subject
        ? pageMeta(
            `AP ${subject.name}: Units, Exam Format and Practice | Preplira`,
            `${subject.summary} Units, exam format and study tools for AP ${subject.name}.`,
          )
        : [{ title: "AP subject not found | Preplira" }, NO_INDEX],
    };
  },
  component: ApSubjectPage,
});

function ApSubjectPage() {
  const { subject: slug } = Route.useParams();
  const subject = getApSubject(slug)!;
  const questions = AP_QUESTIONS[subject.slug];
  const ready = AP_READY_SUBJECTS.some((item) => item === subject.slug);
  const related = AP_SUBJECTS.filter(
    (item) => item.category === subject.category && item.slug !== subject.slug,
  );
  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          key={subject.slug}
          kicker={`AP · ${subject.category}`}
          title={`AP ${subject.name}`}
          intro={subject.summary}
          back={{ to: "/ap/subjects", label: "All AP subjects" }}
        />

        {ready && (
          <section className="track-card mb-6 flex flex-wrap items-center justify-between gap-4 p-6">
            <div>
              <h2 className="font-display text-2xl font-semibold">Practice by unit</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Pick a unit, how many questions, and a timer or no timer.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/ap/practice"
                search={{ subject: subject.slug, unit: 1 }}
                className="rounded-full bg-tomato px-6 py-3 text-sm font-semibold text-tomato-ink transition-opacity hover:opacity-90"
              >
                Choose a unit
              </Link>
              <Link
                to="/ap/bank"
                search={{ subject: subject.slug }}
                className="rounded-full border border-line px-6 py-3 text-sm font-semibold transition-colors hover:border-tomato hover:text-tomato"
              >
                Question bank
              </Link>
            </div>
          </section>
        )}

        <section
          key={`${subject.slug}-exam`}
          className="track-card track-rise mb-8 p-6"
          aria-labelledby="exam-format"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="exam-format" className="font-display text-lg font-semibold">
              Exam format
            </h2>
            <p className="text-sm text-muted-foreground">
              {subject.duration ? `${subject.duration} · ` : ""}Scored 1–5
            </p>
          </div>
          {subject.exam && (
            <ul
              className={`mt-4 grid gap-3 ${subject.exam.length > 2 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"}`}
            >
              {subject.exam.map((part) => (
                <li key={part.part} className="rounded-xl border border-line px-4 py-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <strong className="text-sm">{part.part}</strong>
                    {part.weight && (
                      <span className="font-mono text-xs font-semibold text-tomato">
                        {part.weight}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">{part.detail}</p>
                </li>
              ))}
            </ul>
          )}
          {subject.examNote && (
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{subject.examNote}</p>
          )}
          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            Based on College Board’s course pages. Check there for this year’s date and any updates.
          </p>
        </section>

        {questions && (
          <div key={subject.slug} className="mb-10">
            <h2 className="mb-4 font-display text-2xl font-semibold">Practice questions</h2>
            <QuestionSet
              questions={questions}
              track="ap"
              area={subject.slug}
              areaLabel={`AP ${subject.name}`}
            />
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="grid min-w-0 content-start gap-6">
            <UnitChecklist
              subject={subject.slug}
              units={subject.units}
              canPractice={ready}
              label={subject.unitLabel ?? "Units"}
            />
            {!questions && (
              <div className="track-card p-6 text-sm leading-6 text-muted-foreground">
                Practice questions for AP {subject.name} are on the way. Meanwhile, try a{" "}
                <Link to="/ap/practice" className="font-semibold text-tomato">
                  practice set in another subject
                </Link>
                .
              </div>
            )}
          </div>
          {related.length > 0 && (
            <aside className="track-card content-start self-start p-6">
              <h2 className="font-display text-lg font-semibold">More in {subject.category}</h2>
              <ul className="mt-3 grid gap-1">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to="/ap/$subject"
                      params={{ subject: item.slug }}
                      className="block rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-accent hover:text-tomato"
                    >
                      AP {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </TrackSection>
    </TrackFrame>
  );
}
