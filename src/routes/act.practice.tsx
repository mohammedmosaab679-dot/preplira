import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { QuestionSet } from "@/components/track/QuestionSet";
import { PracticePill as Pill } from "@/components/track/PracticePill";
import {
  ACT_PRACTICE_AREAS,
  actTopics,
  getActPracticeArea,
  type ActPracticeArea,
} from "@/lib/act-topics";
import type { TrackQuestion } from "@/lib/track-questions";
import { pageMeta } from "@/lib/seo";

type Search = { subject?: ActPracticeArea; topic?: number };

export const Route = createFileRoute("/act/practice")({
  validateSearch: (search: Record<string, unknown>): Search => {
    const subject = getActPracticeArea(String(search["subject"] ?? ""))?.id;
    const topic = Number(search["topic"]);
    return {
      ...(subject ? { subject } : {}),
      ...(subject && Number.isInteger(topic) && topic >= 1 && topic <= actTopics(subject).length
        ? { topic }
        : {}),
    };
  },
  head: () => ({
    meta: pageMeta(
      "ACT Practice Questions by Topic | Preplira",
      "Practice ACT English, Math, Reading, Science and the ACT 2 subjects one topic at a time, with or without a timer, and with an explanation for every answer.",
    ),
  }),
  component: ActPractice,
});

const SIZES = [5, 10, 15, 20];
const FIELD =
  "mt-1 block w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-tomato focus-visible:ring-2 focus-visible:ring-ring";
const SECONDARY =
  "rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-tomato hover:text-tomato";

type Lib = typeof import("@/lib/act-practice");
type Session = {
  area: ActPracticeArea;
  topic: string | null;
  items: TrackQuestion[];
  size: number;
  timed: boolean;
  correction: boolean;
};

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
/** Time for a set at real-test pace, rounded to half a minute. */
const limitFor = (pace: number, questions: number) =>
  Math.max(1, Math.round((questions * pace) / 30)) * 30;

function ActPractice() {
  const { subject, topic: topicNumber } = Route.useSearch();
  const navigate = Route.useNavigate();
  const area = getActPracticeArea(subject ?? "english")!;
  const topics = actTopics(area.id);
  const topic = topicNumber ? topics[topicNumber - 1]! : null;
  const [lib, setLib] = useState<Lib | null>(null);
  const [failed, setFailed] = useState(false);
  const [preset, setPreset] = useState<number | "all" | "custom">(5);
  const [custom, setCustom] = useState("");
  const [timed, setTimed] = useState(false);
  const [correction, setCorrection] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [set, setSet] = useState(0);

  useEffect(() => {
    let live = true;
    import("@/lib/act-practice")
      .then((m) => live && setLib(m))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  // A new subject or topic in the address, such as the back button, returns to the choices.
  useEffect(() => setSession(null), [area.id, topicNumber]);

  const counts = useMemo(() => {
    if (!lib) return null;
    return [null, ...topics].map((t) => lib.actTopicQuestions(area.id, t).length);
  }, [lib, area.id, topics]);
  const total = counts?.[topicNumber ?? 0] ?? 0;
  const sizes = SIZES.filter((n) => n < total);
  const typed = Number(custom);
  const customOk = Number.isInteger(typed) && typed >= 1 && typed <= total;
  const size =
    preset === "custom"
      ? customOk
        ? typed
        : 0
      : preset === "all"
        ? total
        : Math.min(preset, total);

  const questions = useMemo(
    () => (session && lib ? lib.buildActSet(session.items, set, session.size) : []),
    [session, lib, set],
  );

  const go = (next: Search) => void navigate({ search: next, resetScroll: false });
  const start = () => {
    if (!lib || !size) return;
    setSet(0);
    setSession({
      area: area.id,
      topic,
      items: lib.actTopicQuestions(area.id, topic),
      size,
      timed,
      correction,
    });
    window.scrollTo({ top: 0 });
  };

  if (session) {
    const info = getActPracticeArea(session.area)!;
    const label = `${info.test} ${info.name}${session.topic ? ` · ${session.topic}` : ""}`;
    return (
      <TrackFrame homeTo="/act" tagline="ACT practice · Standard is free">
        <TrackSection>
          <div className="mb-5 flex max-w-3xl flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-semibold">{label}</h1>
              <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
                Set {set + 1} · {questions.length} question{questions.length === 1 ? "" : "s"} ·{" "}
                {session.timed ? "Timer" : "No timer"} ·{" "}
                {session.correction ? "Correction on" : "Correction off"}
                {(set + 1) * questions.length > session.items.length && " · includes repeats"}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setSession(null)} className={SECONDARY}>
                Change choices
              </button>
              <button type="button" onClick={() => setSet((n) => n + 1)} className={SECONDARY}>
                Next set
              </button>
            </div>
          </div>
          <div className="max-w-3xl">
            <QuestionSet
              key={set}
              questions={questions}
              track="act"
              area={session.area}
              areaLabel={label}
              practice
              correction={session.correction}
              timeLimitSeconds={session.timed ? limitFor(info.pace, questions.length) : undefined}
            />
          </div>
        </TrackSection>
      </TrackFrame>
    );
  }

  return (
    <TrackFrame homeTo="/act" tagline="ACT practice · Standard is free">
      <TrackSection>
        <TrackPageTitle
          kicker="ACT practice"
          title="Practice one topic at a time."
          intro="Short practice sets, not full tests. Choose what you want to work on and press Start."
        />
        <form
          className="track-card grid max-w-3xl gap-6 p-5 md:p-6"
          onSubmit={(event) => {
            event.preventDefault();
            start();
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="min-w-0 text-sm font-semibold">
              Subject
              <select
                value={area.id}
                onChange={(event) => go({ subject: event.target.value as ActPracticeArea })}
                className={FIELD}
              >
                {(["ACT 1", "ACT 2"] as const).map((test) => (
                  <optgroup key={test} label={test}>
                    {ACT_PRACTICE_AREAS.filter((a) => a.test === test).map((a) => (
                      <option key={a.id} value={a.id}>
                        {test} {a.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <label className="min-w-0 text-sm font-semibold">
              Topic
              <select
                value={topicNumber ?? 0}
                onChange={(event) => {
                  const n = Number(event.target.value);
                  go({ subject: area.id, ...(n ? { topic: n } : {}) });
                }}
                className={FIELD}
              >
                {[null, ...topics].map((t, i) => (
                  <option key={t ?? "all"} value={i}>
                    {t ?? "All topics, mixed"}
                    {counts ? ` (${counts[i]} questions)` : ""}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <fieldset>
            <legend className="text-sm font-semibold">How many questions?</legend>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {sizes.map((n) => (
                <Pill key={n} active={preset === n} onClick={() => setPreset(n)}>
                  {n}
                </Pill>
              ))}
              <Pill
                active={
                  preset === "all" || (typeof preset === "number" && total > 0 && preset >= total)
                }
                onClick={() => setPreset("all")}
              >
                All{total ? ` ${total}` : ""}
              </Pill>
              <Pill active={preset === "custom"} onClick={() => setPreset("custom")}>
                Custom
              </Pill>
              {preset === "custom" && (
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={total || undefined}
                  step={1}
                  autoFocus
                  value={custom}
                  onChange={(event) => setCustom(event.target.value)}
                  aria-label="Number of questions"
                  aria-describedby="act-custom-help"
                  placeholder={total ? `1–${total}` : ""}
                  className="w-24 rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-tomato focus-visible:ring-2 focus-visible:ring-ring"
                />
              )}
            </div>
            {preset === "custom" && total > 0 && (
              <p id="act-custom-help" className="mt-2 text-sm text-muted-foreground">
                Type a number from 1 to {total}. Questions on one passage come together.
              </p>
            )}
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold">Timer</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              <Pill active={!timed} onClick={() => setTimed(false)}>
                No timer
              </Pill>
              <Pill active={timed} onClick={() => setTimed(true)}>
                Timer
              </Pill>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {timed
                ? `${size ? `${clock(limitFor(area.pace, size))} for this set, at real test pace. ` : ""}You can pause it and keep the question open.`
                : "Take as long as you need."}
            </p>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold">Correction</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              <Pill active={correction} onClick={() => setCorrection(true)}>
                Correction on
              </Pill>
              <Pill active={!correction} onClick={() => setCorrection(false)}>
                Correction off
              </Pill>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {correction
                ? "You see the right answer and an explanation after each question."
                : "Nothing is marked while you work. Your score and the explanations come after you submit."}
            </p>
          </fieldset>
          {failed && (
            <p role="alert" className="text-sm text-muted-foreground">
              The questions did not load. Check your connection and refresh the page.
            </p>
          )}
          <button
            type="submit"
            disabled={!size}
            className="justify-self-start rounded-full bg-tomato px-7 py-3 text-sm font-semibold text-tomato-ink transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            {!lib && !failed ? "Loading…" : "Start practice"}
          </button>
        </form>
      </TrackSection>
    </TrackFrame>
  );
}
