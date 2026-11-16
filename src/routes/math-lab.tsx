import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { DesmosGraph } from "@/components/DesmosGraph";
import { FormulaReference } from "@/components/ExamCalculator";
import { LessonCheck } from "@/components/LessonQuestion";
import { q } from "@/lib/lesson-types";
import { ArrowRight, BookOpen, Calculator, CheckCircle2 } from "lucide-react";
export const Route = createFileRoute("/math-lab")({
  beforeLoad: () => {
    throw redirect({ to: "/learn", search: { view: "math" } });
  },
  component: MathLab,
  head: () => ({ meta: [{ title: "Math Lab & Desmos | Preplira" }] }),
});
const strategies = [
  {
    title: "Find an intersection",
    tag: "Systems of equations",
    prompt: "Solve y = 2x + 1 and y = −x + 7.",
    concept:
      "A solution to a system makes both equations true at the same time. Each line contains points satisfying one equation, so their intersection satisfies both. If the question asks only for x, use the horizontal coordinate; if it asks for y, use the vertical one. Parallel distinct lines have no solution; identical lines have infinitely many.",
    expressions: ["y=2x+1", "y=-x+7"],
    steps: [
      "Enter both equations on separate lines.",
      "Click the point where the two lines meet.",
      "Read the x-coordinate and y-coordinate.",
    ],
    answer: "The intersection is (2, 5). So x = 2 and y = 5.",
    reasoning: [
      "Set the two expressions for y equal: 2x + 1 = −x + 7.",
      "Add x and subtract 1: 3x = 6, so x = 2.",
      "Substitute x = 2: 2(2) + 1 = 5 and −2 + 7 = 5. Both equations give the same y.",
    ],
    trap: "Do not swap the coordinates or report y when the question asks for x. A graph shows an approximation when the intersection is not an exact simple value; check the equations before rounding.",
    practice: q(
      "Solve the system y = 2x + 1 and y = −x + 10.",
      "Which ordered pair satisfies both equations?",
      [
        [
          "(7, 3)",
          "The coordinates are reversed: at x = 7, the first equation gives y = 15, not 3.",
        ],
        ["(3, 7)", "At x = 3, both 2(3) + 1 and −3 + 10 equal 7."],
        ["(3, 10)", "10 is the second line’s intercept, not the y-value at x = 3."],
        [
          "(9, 19)",
          "Equating the expressions gives 3x = 9, so x = 3, not 9. This pair fails the second equation.",
        ],
      ],
      1,
      "Set 2x + 1 equal to −x + 10, then substitute the x-value into both equations.",
    ),
    tip: "The graph gives a candidate. Substitute it into both equations to verify.",
  },
  {
    title: "Read the roots",
    tag: "Quadratic equations",
    prompt: "Find the solutions to x² − 5x + 6 = 0.",
    concept:
      "A root is an x-value that makes the expression equal zero. On a graph of y = the expression, that occurs at an x-intercept, where y = 0. The y-intercept tells you the value at x = 0; it is usually not a root. A quadratic can have two, one repeated, or no real roots.",
    expressions: ["y=x^2-5x+6", "y=0"],
    steps: [
      "Graph the polynomial as y = x² − 5x + 6.",
      "Find the points where the curve meets the x-axis.",
      "The x-coordinates are the solutions.",
    ],
    answer: "The roots are x = 2 and x = 3.",
    reasoning: [
      "Factor the expression: x² − 5x + 6 = (x − 2)(x − 3).",
      "A product equals zero when at least one factor is zero, giving x = 2 or x = 3.",
      "Check both: 4 − 10 + 6 = 0 and 9 − 15 + 6 = 0. The graph’s x-intercepts match.",
    ],
    trap: "The vertex’s x-coordinate is not generally a root. For an equation such as x² − 5x + 6 = 4, either graph both sides or graph x² − 5x + 2 and find its zeros; do not read the zeros of the unchanged expression.",
    practice: q(
      "Solve x² − 7x + 10 = 0.",
      "Which pair gives the roots?",
      [
        ["−2 and −5", "The factorization is (x − 2)(x − 5), so the roots are positive 2 and 5."],
        ["0 and 10", "10 is the y-intercept; substituting x = 0 gives 10, not zero."],
        [
          "2 and 5",
          "The expression factors as (x − 2)(x − 5), and each value makes one factor zero.",
        ],
        [
          "3.5 and 10",
          "3.5 is the vertex’s x-coordinate and 10 is the y-intercept; neither identifies this pair of roots.",
        ],
      ],
      2,
      "Look for x-intercepts or two numbers that multiply to 10 and add to 7.",
    ),
    tip: "A touching point is a repeated root. A graph that never meets the axis has no real roots.",
  },
  {
    title: "Build an exponential model",
    tag: "Growth and decay",
    prompt:
      "A population starts at 80 and grows 12.5% per year. Model it and find its size after 4 years.",
    concept:
      "Exponential change multiplies the current amount by the same factor each period. Growth of 12.5% keeps the original 100% and adds 12.5%, producing a factor of 1.125. After t years the factor is applied t times: P(t) = initial amount × factor^t. This differs from adding the same fixed amount every year.",
    expressions: ["P(x)=80(1.125)^x", "P(4)"],
    steps: [
      "Convert 12.5% into 0.125. The growth factor is 1 + 0.125.",
      "Enter P(x) = 80(1.125)^x.",
      "Enter P(4) to evaluate the model at 4 years.",
    ],
    answer: "P(4) ≈ 128.145. About 128 organisms in this model.",
    reasoning: [
      "Convert the percent: 12.5 ÷ 100 = 0.125, then use 1 + 0.125 = 1.125.",
      "Each year multiplies the previous population by 1.125, so after four years P(4) = 80(1.125)⁴.",
      "The value is 128.14453125. Round only as the question requires; an organism count is approximately 128.",
    ],
    trap: "For decay use 1 − rate, not the rate alone. A 10% loss leaves 90%, so the factor is 0.9. Match the exponent’s time units to the rate’s period.",
    practice: q(
      "A quantity starts at 200 and decreases by 10% each year.",
      "What is its value after two years under this model?",
      [
        ["162", "A 10% decrease leaves a factor of 0.9. The value is 200(0.9)² = 162."],
        [
          "160",
          "This subtracts 20 twice, treating the change as a fixed amount. In year two the loss is 10% of 180, or 18.",
        ],
        ["242", "200(1.1)² models growth of 10%, not a decrease."],
        ["2", "200(0.1)² uses the loss rate instead of the fraction remaining, 0.9."],
      ],
      0,
      "What fraction remains after a 10% decrease? Apply that factor twice.",
    ),
    tip: "Use 1 + rate for growth and 1 − rate for decay. Time must use the same units as the rate.",
  },
  {
    title: "Evaluate a function",
    tag: "Function notation",
    prompt: "If f(x) = 3x² − 2x + 5, find f(−2).",
    concept:
      "f(−2) means replace every x in the rule with −2. It does not mean multiply f by −2. Use parentheses around a negative input, especially when squaring: (−2)² = 4, whereas −2² is commonly read as −(2²) = −4. Evaluate powers before multiplying and adding.",
    expressions: ["f(x)=3x^2-2x+5", "f(-2)"],
    steps: [
      "Define the function using f(x).",
      "Add f(−2) on a new line.",
      "Read the value below the expression.",
    ],
    answer: "f(−2) = 21.",
    reasoning: [
      "Substitute into every occurrence of x: f(−2) = 3(−2)² − 2(−2) + 5.",
      "Square first: (−2)² = 4. The first term becomes 12 and the second becomes +4.",
      "Add the terms: 12 + 4 + 5 = 21. The calculator evaluation should match.",
    ],
    trap: "Keep parentheses around negative inputs and substitute into every x, not only the first one. The requested f(a) is the output y for input a; it is not a root unless the output equals zero.",
    practice: q(
      "g(x) = 2x² + 3.",
      "What is g(−3)?",
      [
        ["−15", "This treats (−3)² as −9. A negative number squared is positive 9."],
        ["15", "The constant term is +3, not −3. The correct calculation is 18 + 3."],
        ["9", "This uses 2 × 3 + 3 instead of squaring the input before multiplying."],
        ["21", "g(−3) = 2(−3)² + 3 = 2(9) + 3 = 21."],
      ],
      3,
      "Substitute with parentheses, then evaluate the square before the multiplication.",
    ),
    tip: "Function notation is an instruction to substitute, not multiplication.",
  },
];
export function MathLab({ embedded = false }: { embedded?: boolean } = {}) {
  const [selected, setSelected] = useState(0),
    [answer, setAnswer] = useState(false),
    [reference, setReference] = useState(false),
    [free, setFree] = useState(false);
  const lesson = strategies[selected]!;
  return (
    <PageShell
      embedded={embedded}
      kicker="Math Lab · Real Desmos"
      title="Make the graph do the work."
      intro="A graph is most useful when you know what you’re looking for. Try a guided strategy, see the reasoning, then explore on your own."
    >
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => {
            setFree(false);
          }}
          className={free ? "lab-button-secondary" : "lab-button"}
        >
          <BookOpen size={15} />
          Guided strategies
        </button>
        <button
          onClick={() => setFree(true)}
          className={free ? "lab-button" : "lab-button-secondary"}
        >
          <Calculator size={15} />
          Free graphing
        </button>
        <button onClick={() => setReference(true)} className="lab-button-secondary">
          Formula reference
        </button>
      </div>
      {!free && (
        <div className="mb-5 grid gap-2 sm:grid-cols-4">
          {strategies.map((item, i) => (
            <button
              key={item.title}
              onClick={() => {
                setSelected(i);
                setAnswer(false);
              }}
              className={`rounded-xl border p-4 text-left transition-colors ${i === selected ? "border-tomato bg-tomato/5" : "border-line hover:bg-butter/15"}`}
            >
              <span className="lab-eyebrow text-tomato">0{i + 1}</span>
              <strong className="mt-2 block text-sm">{item.title}</strong>
              <span className="mt-1 block text-[11px] text-muted-foreground">{item.tag}</span>
            </button>
          ))}
        </div>
      )}
      <div className={`grid gap-6 ${free ? "" : "lg:grid-cols-[1fr_1.7fr]"}`}>
        {!free && (
          <div className="lab-card p-6">
            <div className="lab-eyebrow text-tomato">{lesson.tag}</div>
            <h2 className="mt-3 font-display text-2xl">{lesson.title}</h2>
            <p className="mt-4 text-sm leading-8 text-muted-foreground">{lesson.concept}</p>
            <div className="lab-eyebrow mt-6 text-tomato">Worked problem</div>
            <p className="mt-4 text-sm leading-7">{lesson.prompt}</p>
            <ol className="mt-5 space-y-4">
              {lesson.steps.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm leading-6">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-butter/25 font-mono text-xs">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <button
              onClick={() => setAnswer((s) => !s)}
              className="mt-6 text-sm font-semibold text-tomato"
            >
              {answer ? "Hide explanation" : "Check the result"}{" "}
              <ArrowRight size={14} className="inline" />
            </button>
            {answer && (
              <div className="animate-rise mt-3 rounded-xl bg-moss/10 p-5 text-sm leading-7">
                <p className="font-semibold">
                  <CheckCircle2 size={15} className="mr-2 inline text-moss" />
                  {lesson.answer}
                </p>
                <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider">
                  Verify it with algebra
                </h3>
                <ol className="mt-3 space-y-3">
                  {lesson.reasoning.map((step, index) => (
                    <li key={step}>
                      {index + 1}. {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <div className="mt-5 rounded-xl bg-tomato/5 p-4">
              <h3 className="text-xs font-semibold">Common trap</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{lesson.trap}</p>
            </div>
            <div className="mt-6 border-t border-line pt-4 text-xs leading-6 text-muted-foreground">
              {lesson.tip}
            </div>
          </div>
        )}
        <DesmosGraph
          key={free ? "free" : selected}
          expressions={free ? [] : lesson.expressions}
          storageKey={free ? "sel:math-free-graph" : undefined}
          className="min-h-[560px]"
        />
      </div>
      {!free && (
        <div className="mt-7">
          <h2 className="mb-4 font-display text-2xl">Now solve a fresh problem.</h2>
          <LessonCheck key={selected} problem={lesson.practice} number={1} onSolved={() => {}} />
        </div>
      )}
      <p className="mt-4 text-xs text-muted-foreground">
        Embedded with the official Desmos API. Guided strategies are original practice examples.
      </p>
      {reference && <FormulaReference onClose={() => setReference(false)} />}
    </PageShell>
  );
}
