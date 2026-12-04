import { NO_INDEX, pageMeta } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { getLesson, LESSONS } from "@/lib/lessons";
import { LESSON_CONTENT } from "@/lib/lesson-content";
import {
  readCompletedLessons,
  readPassedChecks,
  saveCompletedLesson,
  savePassedCheck,
} from "@/lib/lesson-progress";
import { AnswerReasoning, LessonCheck, LessonProblem } from "@/components/LessonQuestion";
import { Check, ArrowRight, ArrowLeft, BookOpen } from "lucide-react";
export const Route = createFileRoute("/lesson/$slug")({
  head: ({ params }) => {
    const lesson = getLesson(params.slug);
    return {
      meta: lesson
        ? pageMeta(
            `${lesson.title}: SAT ${lesson.category === "Strategy" ? "Strategy" : "Reading and Writing"} Lesson | Preplira`,
            `${lesson.summary} A free SAT lesson with worked examples and practice checks.`,
          )
        : [{ title: "Lesson not found | Preplira" }, NO_INDEX],
    };
  },
  component: LessonPage,
});
function LessonPage() {
  const { slug } = Route.useParams();
  return <LessonView key={slug} slug={slug} />;
}
export function LessonView({ slug }: { slug: string }) {
  const lesson = getLesson(slug),
    content = LESSON_CONTENT[slug];
  const [passed, setPassed] = useState<number[]>([]),
    [complete, setComplete] = useState(false),
    [storageAvailable, setStorageAvailable] = useState(true);
  useEffect(() => {
    setPassed(readPassedChecks(slug));
    setComplete(readCompletedLessons().includes(slug));
  }, [slug]);
  if (!lesson || !content)
    return (
      <PageShell kicker="Lesson" title="Lesson not found">
        <Link to="/learn">Back to lessons</Link>
      </PageShell>
    );
  const next = LESSONS[LESSONS.findIndex((item) => item.slug === slug) + 1];
  const ready = content.checks.every((_, index) => passed.includes(index));
  const anchors = [
    ["foundation", "Understand the rule"],
    ["method", "How to solve"],
    ["examples", "Worked examples"],
    ["practice", "Check your understanding"],
  ];
  return (
    <PageShell
      kicker={`${lesson.category} · ${lesson.minutes} min with practice`}
      title={lesson.title}
      intro={lesson.summary}
    >
      <Link
        to="/learn"
        className="mb-7 inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground"
      >
        <ArrowLeft size={13} />
        All lessons
      </Link>
      <nav aria-label="Lesson shortcuts" className="mb-6 grid grid-cols-2 gap-2 lg:hidden">
        {anchors.map(([id, label], i) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex min-h-11 items-center gap-2 rounded-xl border border-line px-3 py-2 text-xs font-semibold"
          >
            <span className="font-mono text-[10px] text-tomato">0{i + 1}</span>
            {label}
          </a>
        ))}
      </nav>
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0 space-y-7">
          <section className="rounded-2xl bg-ink p-6 text-paper sm:p-8">
            <div className="lab-eyebrow text-butter">What you’ll be able to do</div>
            <h2 className="mt-3 font-display text-2xl leading-snug">{content.target}</h2>
            <p className="mt-4 border-t border-paper/15 pt-4 text-sm leading-7 text-paper/70">
              <strong className="font-semibold text-paper">Spot this question: </strong>
              {content.recognize}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-[11px] text-paper/70">
              <span>{content.worked.length} worked examples</span>
              <span aria-hidden="true">·</span>
              <span>{content.checks.length} independent questions</span>
              <span aria-hidden="true">·</span>
              <span>Every answer explained</span>
            </div>
          </section>
          <section id="foundation" className="scroll-mt-28 lab-card p-5 sm:p-8">
            <div className="lab-eyebrow text-tomato">01 / Understand</div>
            <h2 className="mt-3 font-display text-3xl">Build the foundation.</h2>
            <div className="mt-7 space-y-7">
              {content.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="text-base font-semibold leading-7">{section.heading}</h3>
                  <p className="mt-3 text-sm leading-8 text-muted-foreground">{section.body}</p>
                  <div className="mt-4 rounded-xl border-l-2 border-moss bg-moss/5 px-5 py-4">
                    <div className="lab-eyebrow text-moss">See it in a sentence</div>
                    <p className="mt-2 text-sm leading-7">{section.example}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section id="method" className="scroll-mt-28 lab-card p-5 sm:p-8">
            <div className="lab-eyebrow text-tomato">02 / Solve</div>
            <h2 className="mt-3 font-display text-3xl">A method you can repeat.</h2>
            <ol className="mt-7 space-y-6">
              {content.method.map(([heading, body], index) => (
                <li key={heading} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-butter/40 font-mono text-xs">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold leading-7">{heading}</h3>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-96 text-left text-sm">
                <caption className="border-b border-line bg-butter/15 p-4 text-left font-semibold">
                  Quick reference
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className="p-4 text-xs text-muted-foreground">
                      Pattern
                    </th>
                    <th scope="col" className="p-4 text-xs text-muted-foreground">
                      What to check
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {content.reference.map(([pattern, rule, example]) => (
                    <tr key={pattern} className="border-t border-line">
                      <th
                        scope="row"
                        className="w-2/5 p-4 align-top text-xs font-semibold leading-6"
                      >
                        {pattern}
                      </th>
                      <td className="p-4 align-top text-sm leading-7">
                        {rule}
                        <span className="mt-2 block text-xs leading-6 text-muted-foreground">
                          {example}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-7 rounded-xl bg-tomato/5 p-5">
              <h3 className="text-sm font-semibold">Two traps to avoid</h3>
              <div className="mt-4 space-y-4">
                {content.traps.map(([heading, body]) => (
                  <div key={heading}>
                    <p className="text-sm font-semibold leading-7">{heading}</p>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section id="examples" className="scroll-mt-28 space-y-4">
            <div className="px-1">
              <div className="lab-eyebrow text-tomato">03 / Watch the reasoning</div>
              <h2 className="mt-3 font-display text-3xl">Worked examples.</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Try forming an answer before opening the solution. Then follow the steps and compare
                all four choices.
              </p>
            </div>
            {content.worked.map((example, index) => (
              <article key={example.title} className="lab-card p-5 sm:p-7">
                <div className="lab-eyebrow text-muted-foreground">Example {index + 1}</div>
                <h3 className="mt-3 font-display text-2xl">{example.title}</h3>
                <div className="mt-5 rounded-xl bg-butter/10 p-4 sm:p-5">
                  <LessonProblem problem={example.problem} />
                </div>
                <p className="mt-5 text-sm font-semibold leading-7">{example.problem.question}</p>
                <ol className="mt-4 grid gap-2">
                  {example.problem.options.map((option, i) => (
                    <li
                      key={i}
                      className="flex gap-3 rounded-xl border border-line p-4 text-sm leading-6"
                    >
                      <span className="font-mono text-xs text-muted-foreground">
                        {String.fromCharCode(65 + i)}
                      </span>
                      {option.text.trim() || "No punctuation"}
                    </li>
                  ))}
                </ol>
                <details className="mt-5 rounded-xl border border-moss/25 bg-moss/5 p-5">
                  <summary className="cursor-pointer text-sm font-semibold">
                    Show the step-by-step solution
                  </summary>
                  <div className="mt-5 space-y-5">
                    {example.steps.map(([heading, body], i) => (
                      <div key={heading}>
                        <h4 className="text-sm font-semibold">
                          {i + 1}. {heading}
                        </h4>
                        <p className="mt-2 text-sm leading-7 text-muted-foreground">{body}</p>
                      </div>
                    ))}
                  </div>
                  <AnswerReasoning problem={example.problem} />
                  <p className="mt-5 border-t border-moss/20 pt-4 text-sm leading-7">
                    <strong>Keep this pattern: </strong>
                    {example.takeaway}
                  </p>
                </details>
              </article>
            ))}
          </section>
          <section id="practice" className="scroll-mt-28 space-y-4">
            <div className="px-1">
              <div className="lab-eyebrow text-tomato">04 / Your turn</div>
              <h2 className="mt-3 font-display text-3xl">Check your understanding</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Solve both questions using the method. Check your answer to see the deciding clue
                and an explanation for every choice.
              </p>
            </div>
            {content.checks.map((problem, index) => (
              <LessonCheck
                key={`${slug}-${index}`}
                problem={problem}
                number={index + 1}
                onSolved={() => {
                  setPassed((previous) => [...new Set([...previous, index])]);
                  if (!savePassedCheck(slug, index)) setStorageAvailable(false);
                }}
              />
            ))}
          </section>
          <div className="lab-card p-6 sm:p-8">
            <div className="lab-eyebrow text-moss">Keep going</div>
            <h2 className="mt-3 font-display text-2xl">
              {ready ? "You’ve solved both checks." : "Turn the method into a habit."}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Fresh questions test whether you can recognize the pattern in a new context. The
              practice set covers this lesson’s broader skill family.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                disabled={!ready && !complete}
                onClick={() => {
                  if (!saveCompletedLesson(slug)) setStorageAvailable(false);
                  setComplete(true);
                }}
                className="lab-button disabled:cursor-not-allowed disabled:opacity-40"
              >
                {complete ? (
                  <>
                    <Check size={14} />
                    Lesson complete
                  </>
                ) : (
                  "Mark lesson complete"
                )}
              </button>
              <Link
                to="/practice/$skill"
                params={{ skill: lesson.skillSlug }}
                className="lab-button-secondary"
              >
                Practice this skill family <ArrowRight size={14} />
              </Link>
            </div>
            {!ready && !complete && (
              <p className="mt-3 text-xs text-muted-foreground">
                Solve both independent questions correctly to mark this lesson complete.
              </p>
            )}
            {!storageAvailable && (
              <p role="status" className="mt-3 text-xs text-tomato">
                Browser storage is unavailable. Your progress will last for this visit.
              </p>
            )}
            {next && (
              <Link
                to="/lesson/$slug"
                params={{ slug: next.slug }}
                className="mt-6 inline-flex items-center gap-2 border-t border-line pt-5 text-sm font-semibold"
              >
                Next: {next.title} <ArrowRight size={14} />
              </Link>
            )}
          </div>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-28">
          <nav aria-label="On this lesson" className="lab-card hidden p-5 lg:block">
            <div className="lab-eyebrow text-muted-foreground">On this lesson</div>
            <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1">
              {anchors.map(([id, label], i) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="flex items-center gap-3 rounded-lg px-2 py-2 text-xs font-semibold transition-colors hover:bg-butter/20"
                >
                  <span className="font-mono text-[10px] text-tomato">0{i + 1}</span>
                  {label}
                </a>
              ))}
            </div>
          </nav>
          <div className="rounded-2xl bg-butter/20 p-6">
            <div className="lab-eyebrow text-muted-foreground">Keep this checklist</div>
            <h2 className="mt-3 font-display text-xl">Before you answer</h2>
            <ul className="mt-4 space-y-4">
              {content.checklist.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7">
                  <Check size={14} className="mt-1.5 shrink-0 text-moss" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lab-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">Your practice progress</span>
              <BookOpen size={14} className="text-moss" />
            </div>
            <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
              {passed.length} of {content.checks.length} checks solved
            </p>
            <div className="mt-3 flex gap-2">
              {content.checks.map((_, i) => (
                <span
                  key={i}
                  className={`h-2 flex-1 rounded-full ${passed.includes(i) ? "bg-moss" : "bg-ink/10"}`}
                />
              ))}
            </div>
            {complete && (
              <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-moss">
                <Check size={13} />
                Lesson complete
              </p>
            )}
            {content.ruleLab && (
              <Link
                to="/learn"
                search={{ view: "rules" }}
                className="mt-5 block border-t border-line pt-4 text-xs font-semibold text-tomato"
              >
                Experiment with the rule in Rule Lab ↗
              </Link>
            )}
          </div>
        </aside>
      </div>
      <p className="mt-10 border-t border-line pt-5 text-xs leading-6 text-muted-foreground">
        Original teaching examples by Preplira. Skill coverage follows{" "}
        <a
          href="https://satsuite.collegeboard.org/practice/content-domains"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          College Board’s Reading & Writing domains
        </a>
        .
        {slug === "pacing" && (
          <>
            {" "}
            Standard module timing:{" "}
            <a
              href="https://satsuite.collegeboard.org/sat/whats-on-the-test/structure"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              official SAT structure
            </a>
            .
          </>
        )}
      </p>
    </PageShell>
  );
}
