import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Act2SubjectTabs } from "@/components/track/Act2Exams";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { act2Subject, isAct2SubjectId } from "@/lib/act2/subjects";
import { NO_INDEX, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/act/study/$subject")({
  loader: async ({ params }) => {
    if (!isAct2SubjectId(params.subject)) throw notFound();
    const { ACT2_LESSONS } = await import("@/lib/act2/lessons");
    return { subject: params.subject, lessons: ACT2_LESSONS[params.subject] };
  },
  head: ({ params }) => {
    if (!isAct2SubjectId(params.subject))
      return { meta: [{ title: "ACT 2 subject not found | Preplira" }, NO_INDEX] };
    const { name } = act2Subject(params.subject);
    return {
      meta: pageMeta(
        `ACT 2 ${name} Study Notes | Preplira`,
        `Key ideas, worked examples and common mistakes for the ACT ${name} subject test, with full practice tests.`,
      ),
    };
  },
  component: Act2Study,
});

function Act2Study() {
  const { subject, lessons } = Route.useLoaderData();
  const info = act2Subject(subject);
  return (
    <TrackFrame homeTo="/act" tagline={`ACT 2 · ${info.name} study notes`}>
      <TrackSection>
        <TrackPageTitle
          kicker="ACT 2 study notes"
          title={info.name}
          intro="The key ideas for each topic, one worked example and the mistake to avoid."
        />
        <Act2SubjectTabs current={subject} to="study" />
        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <nav aria-label="Topics" className="lg:sticky lg:top-28 lg:self-start">
            <ol className="grid gap-1 text-sm">
              {lessons.map((lesson, i) => (
                <li key={lesson.id}>
                  <a href={`#${lesson.id}`} className="block rounded-md py-1 hover:text-tomato">
                    {i + 1}. {lesson.title}
                  </a>
                </li>
              ))}
            </ol>
            <Link
              to="/act/exams"
              search={{ subject }}
              className="mt-5 inline-block rounded-full bg-tomato px-5 py-2.5 text-sm font-semibold text-tomato-ink"
            >
              Take a {info.name} test
            </Link>
          </nav>
          <div className="grid min-w-0 gap-6">
            {lessons.map((lesson, i) => (
              <section key={lesson.id} id={lesson.id} className="track-card scroll-mt-28 p-6">
                <h2 className="font-display text-2xl font-semibold tracking-tight">
                  {i + 1}. {lesson.title}
                </h2>
                <ul className="mt-4 grid list-disc gap-2 pl-5 leading-7 marker:text-tomato">
                  {lesson.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="mt-5 rounded-xl border border-line bg-paper p-4 leading-7">
                  <h3 className="font-semibold">Worked example</h3>
                  <p className="mt-1">{lesson.example.question}</p>
                  <ol className="mt-2 list-decimal pl-5">
                    {lesson.example.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <p className="mt-2">
                    <strong>Answer:</strong> {lesson.example.answer}
                  </p>
                </div>
                <p className="mt-4 leading-7">
                  <strong>Common mistake:</strong> {lesson.mistake}
                </p>
              </section>
            ))}
          </div>
        </div>
      </TrackSection>
    </TrackFrame>
  );
}
