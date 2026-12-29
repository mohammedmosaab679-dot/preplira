import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PracticePill } from "@/components/track/PracticePill";
import { QuestionSet } from "@/components/track/QuestionSet";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { EST_BLUEPRINTS, type EstSubjectId } from "@/lib/est/blueprint";
import {
  EST_FORMS,
  EST_READY_SUBJECTS,
  estName,
  estSections,
  isEstReady,
  loadEstPaper,
  type EstSection,
} from "@/lib/est/load";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/est/exams")({
  validateSearch: (search: Record<string, unknown>): { subject?: EstSubjectId; test?: number } => {
    const subject = search["subject"];
    if (!isEstReady(subject)) return {};
    const test = Number(search["test"]);
    return { subject, ...(EST_FORMS[subject].includes(test) ? { test } : {}) };
  },
  head: () => ({
    meta: pageMeta(
      "Free EST Practice Tests: EST I and EST II | Preplira",
      "Full EST I Literacy and Math tests and EST II Math, Biology, Chemistry and Physics tests in the 2026 format, timed, with an explanation for every answer.",
    ),
  }),
  component: EstExams,
});

function EstExams() {
  const { subject = EST_READY_SUBJECTS[0], test } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [sections, setSections] = useState<EstSection[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(0);
  const [scores, setScores] = useState<Record<number, { correct: number; total: number }>>({});
  const form = subject && (test ?? EST_FORMS[subject][0]);

  useEffect(() => {
    if (!subject || !form) return;
    let live = true;
    setSections(null);
    setFailed(false);
    setOpen(0);
    setScores({});
    loadEstPaper(subject, form)
      .then((paper) => live && setSections(estSections(paper)))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [subject, form]);

  if (!subject || !form) return null;
  const { calculator, minutes, questions } = EST_BLUEPRINTS[subject];
  const section = sections?.[open];
  const done = Object.values(scores);
  const total = done.reduce((sum, score) => sum + score.total, 0);
  const go = (next: { subject: EstSubjectId; test?: number }) =>
    void navigate({ search: next, resetScroll: false });
  return (
    <TrackFrame homeTo="/est" tagline="EST practice · Every test free">
      <TrackSection>
        <TrackPageTitle
          kicker="EST tests"
          title="Full EST practice tests, free."
          intro="Original tests in the 2026 EST format and timing. There is no penalty for a wrong answer, so answer everything."
        />
        <div className="track-card grid gap-5 p-5">
          {([1, 2] as const).map((exam) => {
            const ready = EST_READY_SUBJECTS.filter((id) => EST_BLUEPRINTS[id].exam === exam);
            return ready.length ? (
              <div key={exam} className="flex flex-wrap items-center gap-2">
                <span className="w-14 text-sm font-semibold text-muted-foreground">
                  EST {exam === 1 ? "I" : "II"}
                </span>
                {ready.map((id) => (
                  <PracticePill
                    key={id}
                    active={id === subject}
                    onClick={() => go({ subject: id })}
                  >
                    {EST_BLUEPRINTS[id].name}
                  </PracticePill>
                ))}
              </div>
            ) : null;
          })}
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
            {EST_FORMS[subject].map((number) => (
              <PracticePill
                key={number}
                active={number === form}
                onClick={() => go({ subject, test: number })}
              >
                Test {number}
              </PracticePill>
            ))}
            <p className="ml-auto text-xs text-muted-foreground">
              {questions} questions · {minutes} min · {calculator ?? "No calculator"}
            </p>
          </div>
        </div>
        {sections && sections.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Test modules">
            {sections.map(({ part }, index) => (
              <PracticePill key={part.id} active={index === open} onClick={() => setOpen(index)}>
                {part.title}
                {scores[index] ? " ✓" : ""}
              </PracticePill>
            ))}
          </div>
        )}
        <div className="mt-4">
          {failed && <p className="text-sm">This test could not load. Refresh to try again.</p>}
          {!failed && !section && <p className="text-sm text-muted-foreground">Loading…</p>}
          {section && (
            <QuestionSet
              key={`${subject}-${form}-${section.part.id}`}
              questions={section.questions}
              track="est"
              area={`est-${subject}-${form}`}
              areaLabel={`${estName(subject)} · Test ${form}${sections.length > 1 ? ` · ${section.part.title}` : ""}`}
              timeLimitSeconds={section.seconds}
              startLabel={sections.length > 1 ? "Start this module" : "Start the test"}
              onFinish={(correct, count) =>
                setScores((old) => ({ ...old, [open]: { correct, total: count } }))
              }
            />
          )}
        </div>
        {sections && sections.length > 1 && done.length > 0 && (
          <p className="track-card mt-6 p-5 text-sm" role="status">
            {done.length} of {sections.length} modules finished:{" "}
            <strong>
              {done.reduce((sum, score) => sum + score.correct, 0)} of {total} correct
            </strong>
          </p>
        )}
      </TrackSection>
    </TrackFrame>
  );
}
