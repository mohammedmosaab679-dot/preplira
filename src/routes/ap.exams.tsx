import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TrackFrame, TrackPageTitle, TrackSection } from "@/components/track/TrackFrame";
import { QuestionSet } from "@/components/track/QuestionSet";
import { ApFrqSection } from "@/components/track/ApFrqSection";
import { AP_CATEGORIES, AP_SUBJECTS, getApSubject } from "@/lib/ap-content";
import {
  AP_FORMS_PER_SUBJECT,
  apPlan,
  apScore,
  buildApForm,
  type ApBank,
  type ApForm,
} from "@/lib/ap-forms";
import { AP_BANKS, AP_READY_SUBJECTS, type ApExamSubject } from "@/lib/ap-banks";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/ap/exams")({
  validateSearch: (search: Record<string, unknown>): { subject?: ApExamSubject; form?: number } => {
    const subject = String(search["subject"] ?? "");
    const form = Math.floor(Number(search["form"]));
    return {
      ...((AP_READY_SUBJECTS as readonly string[]).includes(subject)
        ? { subject: subject as ApExamSubject }
        : {}),
      ...(form >= 1 && form <= AP_FORMS_PER_SUBJECT ? { form } : {}),
    };
  },
  head: () => ({
    meta: pageMeta(
      "Free Full-Length AP Practice Exams | Preplira",
      "Free full-length AP practice exams with timed multiple choice, free response, scoring guidelines and an estimated AP score.",
    ),
  }),
  component: ApExams,
});

function ApExams() {
  const { subject: linked, form: linkedForm } = Route.useSearch();
  const navigate = Route.useNavigate();
  const subject: ApExamSubject = linked ?? AP_READY_SUBJECTS[0]!;
  const formNumber = linkedForm ?? 1;
  const [bank, setBank] = useState<ApBank | null>(null);
  const [form, setForm] = useState<ApForm | null>(null);
  const [failed, setFailed] = useState(false);
  const [section, setSection] = useState<"mcq" | "frq">("mcq");
  const [mcq, setMcq] = useState<{ correct: number; total: number } | null>(null);
  const [frq, setFrq] = useState<{ earned: number; total: number } | null>(null);
  const name = getApSubject(subject)?.name ?? subject;
  const plan = apPlan(subject);

  useEffect(() => {
    let live = true;
    setBank(null);
    setFailed(false);
    AP_BANKS[subject]()
      .then((b) => live && setBank(b))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [subject]);

  useEffect(() => {
    setSection("mcq");
    setMcq(null);
    setFrq(null);
    if (!bank || bank.slug !== subject) return setForm(null);
    const ready =
      bank.mcq.length + bank.mcqTemplates.length > 0 &&
      bank.frq.length + bank.frqTemplates.length > 0;
    setForm(ready ? buildApForm(bank, formNumber) : null);
  }, [bank, subject, formNumber]);

  const go = (next: { subject?: ApExamSubject; form?: number }) =>
    void navigate({ search: { subject: next.subject ?? subject, form: next.form ?? formNumber } });
  const onScored = useCallback((earned: number, total: number) => setFrq({ earned, total }), []);
  const score =
    mcq && frq && frq.total
      ? apScore(mcq.correct / mcq.total, frq.earned / frq.total, plan.mcqWeight)
      : null;

  return (
    <TrackFrame homeTo="/ap" tagline="AP practice · Every exam free">
      <TrackSection>
        <TrackPageTitle
          kicker="AP exams"
          title="Full AP practice exams, free."
          intro="Timed multiple choice, then free response scored against guidelines, with an estimated AP score."
        />

        <div className="track-card flex flex-wrap items-end gap-4 p-4">
          <label className="text-sm font-semibold">
            Subject
            <select
              value={subject}
              onChange={(e) => go({ subject: e.target.value as ApExamSubject, form: 1 })}
              className="mt-1 block rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-tomato"
            >
              {AP_READY_SUBJECTS.map((slug) => (
                <option key={slug} value={slug}>
                  AP {getApSubject(slug)?.name ?? slug}
                </option>
              ))}
            </select>
          </label>
          <div className="text-sm font-semibold">
            Test
            <div className="mt-1 flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous test"
                disabled={formNumber <= 1}
                onClick={() => go({ form: formNumber - 1 })}
                className="rounded-full border border-line p-1.5 disabled:opacity-40"
              >
                <ChevronLeft size={16} />
              </button>
              <input
                type="number"
                min={1}
                max={AP_FORMS_PER_SUBJECT}
                value={formNumber}
                aria-label="Test number"
                onChange={(e) => {
                  const n = Math.floor(Number(e.target.value));
                  if (n >= 1 && n <= AP_FORMS_PER_SUBJECT) go({ form: n });
                }}
                className="w-16 rounded-lg border border-line bg-paper px-2 py-1.5 text-center font-mono text-sm"
              />
              <span className="text-xs font-normal text-muted-foreground">
                of {AP_FORMS_PER_SUBJECT}
              </span>
              <button
                type="button"
                aria-label="Next test"
                disabled={formNumber >= AP_FORMS_PER_SUBJECT}
                onClick={() => go({ form: formNumber + 1 })}
                className="rounded-full border border-line p-1.5 disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <p className="ml-auto text-xs text-muted-foreground">
            Section I: {plan.mcq.count} questions · {plan.mcq.minutes} min · Section II:{" "}
            {plan.frq.count} questions · {plan.frq.minutes} min
          </p>
        </div>

        <div className="mt-4 flex gap-2" role="tablist" aria-label="Exam sections">
          {(
            [
              ["mcq", "Section I: Multiple choice"],
              ["frq", "Section II: Free response"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={section === id}
              onClick={() => setSection(id)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                section === id ? "border-ink bg-ink text-paper" : "border-line"
              }`}
            >
              {label}
              {id === "mcq" && mcq ? " ✓" : ""}
              {id === "frq" && frq ? " ✓" : ""}
            </button>
          ))}
        </div>

        <div className="mt-4">
          {failed && <p className="text-sm">This exam could not load. Refresh to try again.</p>}
          {!failed && !form && (
            <p className="text-sm text-muted-foreground">
              {bank ? `AP ${name} exams are being written. Check back soon.` : "Loading…"}
            </p>
          )}
          {form && section === "mcq" && (
            <QuestionSet
              key={`${subject}-${formNumber}-mcq`}
              questions={form.mcq}
              track="ap"
              area={`ap-${subject}-test-${formNumber}`}
              areaLabel={`AP ${name} · Test ${formNumber} · Section I`}
              timeLimitSeconds={plan.mcq.minutes * 60}
              startLabel="Start Section I"
              onFinish={(correct, total) => setMcq({ correct, total })}
            />
          )}
          {form && section === "frq" && (
            <ApFrqSection
              key={`${subject}-${formNumber}-frq`}
              questions={form.frq}
              minutes={plan.frq.minutes}
              subject={name}
              onScored={onScored}
            />
          )}
        </div>

        {(mcq || frq) && (
          <div className="track-card mt-6 p-5">
            <p className="text-sm">
              {mcq ? `Section I: ${mcq.correct} of ${mcq.total} correct. ` : ""}
              {frq ? `Section II: ${frq.earned} of ${frq.total} points. ` : ""}
            </p>
            {score ? (
              <p className="mt-1 font-display text-2xl font-semibold">
                Estimated AP score: {score}
              </p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">
                Finish both sections for an estimated AP score.
              </p>
            )}
          </div>
        )}

        <details className="mt-12">
          <summary className="cursor-pointer font-display text-xl font-semibold">
            Format of every AP exam
          </summary>
          <div className="mt-4 grid gap-6">
            {AP_CATEGORIES.map((category) => (
              <div key={category}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-tomato">
                  {category}
                </h3>
                <ul className="track-card mt-2 divide-y divide-line text-sm">
                  {AP_SUBJECTS.filter((s) => s.category === category).map((s) => (
                    <li key={s.slug} className="px-4 py-3">
                      <Link
                        to="/ap/$subject"
                        params={{ subject: s.slug }}
                        className="font-semibold hover:text-tomato"
                      >
                        AP {s.name}
                      </Link>
                      <span className="block text-muted-foreground">
                        {s.exam
                          ? s.exam.map((part) => `${part.part}: ${part.detail}`).join(" · ")
                          : s.examNote}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </TrackSection>
    </TrackFrame>
  );
}
