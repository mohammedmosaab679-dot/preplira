import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PracticePill } from "@/components/track/PracticePill";
import { QuestionSet } from "@/components/track/QuestionSet";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { EST_BLUEPRINTS, type EstSubjectId } from "@/lib/est/blueprint";
import { EST_READY_SUBJECTS, estName, isEstReady, loadEstBank } from "@/lib/est/load";
import { estPracticeSet } from "@/lib/est/practice";
import { pageMeta } from "@/lib/seo";
import type { BankItem } from "@/lib/track-bank";
import type { TrackQuestion } from "@/lib/track-questions";

export const Route = createFileRoute("/est/practice")({
  validateSearch: (search: Record<string, unknown>): { subject?: EstSubjectId } =>
    isEstReady(search["subject"]) ? { subject: search["subject"] } : {},
  head: () => ({
    meta: pageMeta(
      "EST Practice Questions by Topic | Preplira",
      "Practice EST I and EST II one topic at a time, with or without a timer. Original questions with an explanation for every answer.",
    ),
  }),
  component: EstPractice,
});

const FIELD =
  "mt-1 block w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-tomato focus-visible:ring-2 focus-visible:ring-ring";

function EstPractice() {
  const { subject = EST_READY_SUBJECTS[0] } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [bank, setBank] = useState<{ subject: string; items: BankItem[] } | null>(null);
  const [failed, setFailed] = useState(false);
  const [topic, setTopic] = useState("");
  const [size, setSize] = useState(10);
  const [timed, setTimed] = useState(false);
  const [correction, setCorrection] = useState(true);
  const [set, setSet] = useState<TrackQuestion[] | null>(null);

  useEffect(() => {
    if (!subject) return;
    let live = true;
    setTopic("");
    setSet(null);
    setFailed(false);
    loadEstBank(subject)
      .then((items) => live && setBank({ subject, items }))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [subject]);

  if (!subject) return null;
  const items = bank?.subject === subject ? bank.items : [];
  const topics = [...new Set(items.map((item) => item.topic))];
  const chosen = topic ? items.filter((item) => item.topic === topic) : items;
  const start = () => {
    setSet(estPracticeSet(chosen, size));
    window.scrollTo({ top: 0 });
  };
  const { minutes, questions } = EST_BLUEPRINTS[subject];

  return (
    <TrackFrame homeTo="/est" tagline="EST practice · Standard is free">
      <TrackSection>
        {set ? (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h1 className="font-display text-2xl font-semibold">
                {estName(subject)}
                {topic && ` · ${topic}`}
              </h1>
              <div className="flex flex-wrap gap-2">
                <PracticePill active={false} onClick={() => setSet(null)}>
                  Change choices
                </PracticePill>
                <PracticePill active={false} onClick={start}>
                  New set
                </PracticePill>
              </div>
            </div>
            <QuestionSet
              questions={set}
              track="est"
              area={subject}
              areaLabel={`${estName(subject)}${topic ? ` · ${topic}` : ""}`}
              practice
              correction={correction}
              timeLimitSeconds={
                timed ? Math.ceil((set.length * minutes * 60) / questions) : undefined
              }
            />
          </>
        ) : (
          <>
            <TrackPageTitle
              kicker="EST practice"
              title="Practice one topic at a time."
              intro="Short sets from the same questions as the full tests. Take a full test first if you want its questions to be new."
            />
            <form
              className="track-card grid max-w-3xl gap-6 p-5 md:p-6"
              onSubmit={(event) => {
                event.preventDefault();
                if (chosen.length) start();
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="min-w-0 text-sm font-semibold">
                  Subject
                  <select
                    className={FIELD}
                    value={subject}
                    onChange={(event) =>
                      void navigate({
                        search: { subject: event.target.value as EstSubjectId },
                        resetScroll: false,
                      })
                    }
                  >
                    {EST_READY_SUBJECTS.map((id) => (
                      <option key={id} value={id}>
                        {estName(id)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="min-w-0 text-sm font-semibold">
                  Topic
                  <select
                    className={FIELD}
                    value={topic}
                    disabled={!items.length}
                    onChange={(event) => setTopic(event.target.value)}
                  >
                    <option value="">
                      {failed
                        ? "Not available"
                        : items.length
                          ? `All topics (${items.length} questions)`
                          : "Loading…"}
                    </option>
                    {topics.map((name) => (
                      <option key={name} value={name}>
                        {name} ({items.filter((item) => item.topic === name).length})
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div role="group" aria-label="How many questions" className="flex flex-wrap gap-2">
                {[5, 10, 15, 20, 30].map((count) => (
                  <PracticePill key={count} active={size === count} onClick={() => setSize(count)}>
                    {count} questions
                  </PracticePill>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={timed}
                    onChange={(event) => setTimed(event.target.checked)}
                  />
                  Timer at real test pace
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={correction}
                    onChange={(event) => setCorrection(event.target.checked)}
                  />
                  Explain each answer right away
                </label>
              </div>
              <button
                disabled={!chosen.length}
                className="w-fit rounded-full bg-tomato px-6 py-3 text-sm font-semibold text-tomato-ink disabled:opacity-40"
              >
                Start practice
              </button>
            </form>
          </>
        )}
      </TrackSection>
    </TrackFrame>
  );
}
