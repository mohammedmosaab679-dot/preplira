import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { QuestionSet } from "@/components/track/QuestionSet";
import {
  AP_CATEGORIES,
  AP_PRACTICE_SLUGS,
  AP_QUESTIONS,
  AP_SUBJECTS,
  getApSubject,
} from "@/lib/ap-content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/ap/exams")({
  head: () => ({
    meta: pageMeta(
      "AP Exam Formats and Timed Practice | Preplira",
      "The format of every AP exam in one table, plus timed multiple-choice practice.",
    ),
  }),
  component: ApExams,
});

function ApExams() {
  const [slug, setSlug] = useState(AP_PRACTICE_SLUGS[0]!);
  const questions = AP_QUESTIONS[slug] ?? [];
  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="AP exams"
          title="Know every exam. Practise the pace."
          intro="A timed multiple-choice set at about 1 minute 30 seconds a question, then the format of every AP exam."
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="min-w-0">
            <QuestionSet
              key={slug}
              questions={questions}
              track="ap"
              area={`timed-${slug}`}
              areaLabel={`AP ${getApSubject(slug)?.name ?? slug} · timed`}
              timeLimitSeconds={questions.length * 90}
            />
          </div>
          <aside className="track-card track-rise h-fit p-5 [animation-delay:120ms]">
            <label htmlFor="ap-timed-subject" className="text-sm font-semibold">
              Timed set subject
            </label>
            <select
              id="ap-timed-subject"
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
              className="mt-2 w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-tomato"
            >
              {AP_PRACTICE_SLUGS.map((item) => (
                <option key={item} value={item}>
                  AP {getApSubject(item)?.name ?? item}
                </option>
              ))}
            </select>
          </aside>
        </div>

        <section className="mt-14">
          <h2 className="font-display text-3xl font-semibold tracking-tight">Exam formats</h2>
          <div className="mt-6 grid gap-8">
            {AP_CATEGORIES.map((category) => (
              <div key={category}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-tomato">
                  {category}
                </h3>
                <div className="track-card mt-3 overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="border-b border-line text-xs text-muted-foreground">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Subject</th>
                        <th className="px-4 py-3 font-semibold">Format</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {AP_SUBJECTS.filter((subject) => subject.category === category).map(
                        (subject) => (
                          <tr key={subject.slug} className="align-top">
                            <td className="px-4 py-3 font-semibold">
                              <Link
                                to="/ap/$subject"
                                params={{ subject: subject.slug }}
                                className="hover:text-tomato"
                              >
                                AP {subject.name}
                              </Link>
                            </td>
                            <td className="px-4 py-3 text-muted-foreground">
                              {subject.exam
                                ? subject.exam
                                    .map((part) => `${part.part}: ${part.detail}`)
                                    .join(" · ")
                                : subject.examNote}
                            </td>
                          </tr>
                        ),
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>
      </TrackSection>
    </TrackFrame>
  );
}
