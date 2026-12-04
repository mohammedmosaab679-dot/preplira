import { pageMeta } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Calculator, ChevronLeft, ChevronRight } from "lucide-react";
import { DesmosGraph } from "@/components/DesmosGraph";
import { formatMathNotation } from "@/components/MathNotation";
import { PageShell } from "@/components/PageShell";
import {
  DESMOS_PRACTICE_COUNT,
  DESMOS_TOPICS,
  desmosAnswerMatches,
  desmosPracticeNumbers,
  desmosPracticeQuestion,
  type DesmosTopic,
} from "@/lib/desmos-practice";
import { SLIDER_TOPIC } from "@/lib/desmos-slider-practice";
import { TILDE_TOPIC } from "@/lib/desmos-tilde-practice";

export const Route = createFileRoute("/desmos-practice")({
  validateSearch: (search): { q?: number; section?: DesmosTopic } => {
    const section = DESMOS_TOPICS.find((topic) => topic === search["section"]);
    const q = search["q"];
    return {
      ...(typeof q === "number" && Number.isInteger(q) && q >= 1 && q <= DESMOS_PRACTICE_COUNT
        ? { q }
        : {}),
      ...(section ? { section } : {}),
    };
  },
  component: DesmosPractice,
  head: () => ({
    meta: pageMeta(
      "Desmos Practice for the SAT | Preplira",
      "Learn to solve digital SAT Math questions faster with the built-in Desmos graphing calculator.",
    ),
  }),
});

const SERIES = ["#225abb", "#a23764"];
type Question = ReturnType<typeof desmosPracticeQuestion>;
type GraphQuestion = Extract<Question, { method: "graph" }>;
type DataQuestion = Extract<Question, { method: "data" }>;

function DesmosPractice() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const topic = search.section;
  const queue = topic ? desmosPracticeNumbers(topic) : undefined;
  const requested = search.q ?? 1;
  const q = queue && !queue.includes(requested) ? queue[0]! : requested;
  const question = desmosPracticeQuestion(q);
  const position = queue?.indexOf(q) ?? q - 1;
  const count = queue?.length ?? DESMOS_PRACTICE_COUNT;

  function open(id: number) {
    void navigate({ search: { q: id, ...(topic ? { section: topic } : {}) }, resetScroll: false });
  }

  return (
    <PageShell
      kicker="Math Hub"
      title="Solve it with Desmos"
      intro={
        DESMOS_PRACTICE_COUNT.toLocaleString("en-US") +
        " calculator problems across " +
        DESMOS_TOPICS.length +
        " sections. Open any section to practice with worked solutions and calculator setups."
      }
    >
      <nav aria-label="Desmos sections" className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {DESMOS_TOPICS.map((section) => (
          <Link
            key={section}
            to="/desmos-practice"
            search={{ section }}
            resetScroll={false}
            aria-current={section === topic ? "page" : undefined}
            className={
              "lab-card flex flex-col gap-1 p-4 hover:border-moss " +
              (section === topic ? "border-moss bg-moss/10" : "")
            }
          >
            <span className="font-semibold">{section}</span>
            <span className="text-sm text-muted-foreground">
              {desmosPracticeNumbers(section).length.toLocaleString("en-US")} questions
            </span>
          </Link>
        ))}
      </nav>
      {topic === TILDE_TOPIC && (
        <details className="lab-card mb-5 p-4">
          <summary className="cursor-pointer font-semibold">How the tilde trick works</summary>
          <p className="mt-2 text-sm leading-6">
            Put several distinct values in a list such as x₁ = [−2, −1, 0, 1, 2]. Replace x with x₁
            on both sides and use ~ to fit the unknown coefficients. Read the parameter the question
            asks for, then check it by comparing coefficients or using vertex form.
          </p>
        </details>
      )}
      {topic === SLIDER_TOPIC && (
        <details className="lab-card mb-5 p-4">
          <summary className="cursor-pointer font-semibold">
            How to use a slider for intersections
          </summary>
          <p className="mt-2 text-sm leading-6">
            Open the slider setup to graph both equations with k as a slider. Drag the slider or
            type a value beside k. Click a crossing to read its coordinates. Near a tangency, zoom
            in and use the equation to confirm that two crossings have merged into one.
          </p>
        </details>
      )}
      <div className="lab-card mb-4 flex flex-wrap items-end gap-4 p-5">
        {topic && (
          <Link
            to="/desmos-practice"
            search={{ q }}
            resetScroll={false}
            className="lab-button-secondary"
          >
            All questions
          </Link>
        )}
        <form
          className="flex items-end gap-2"
          key={q + ":" + (topic ?? "")}
          onSubmit={(event) => {
            event.preventDefault();
            const number = Number(new FormData(event.currentTarget).get("number"));
            if (Number.isInteger(number) && number >= 1 && number <= count)
              open(queue?.[number - 1] ?? number);
          }}
        >
          <label className="grid gap-1 text-sm font-semibold">
            {topic ? "Question in " + topic : "Question number"}
            <input
              className="lab-input max-w-36"
              name="number"
              type="number"
              min={1}
              max={count}
              defaultValue={position + 1}
              required
            />
          </label>
          <button className="lab-button-secondary" type="submit">
            Go
          </button>
        </form>
        <div className="ml-auto flex gap-2">
          <button
            className="lab-button-secondary"
            type="button"
            aria-label="Previous question"
            disabled={position < 1}
            onClick={() => open(queue?.[position - 1] ?? q - 1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            className="lab-button-secondary"
            type="button"
            aria-label="Next question"
            disabled={position < 0 || position + 1 >= count}
            onClick={() => open(queue?.[position + 1] ?? q + 1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <PracticeQuestion key={q} question={question} position={position + 1} count={count} />
    </PageShell>
  );
}

function PracticeQuestion({
  question,
  position,
  count,
}: {
  question: Question;
  position: number;
  count: number;
}) {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<"correct" | "retry">();
  const [reveal, setReveal] = useState(false);
  const [calculator, setCalculator] = useState<"blank" | "starter" | "worked">();
  const [hints, setHints] = useState<number>();
  const slider = question.method === "graph" ? question.slider : undefined;
  const countQuestion = question.method === "graph" && question.solutionPoints !== undefined;
  const entries =
    question.method === "graph" ? question.curves.map((curve) => curve.entry) : question.entries;
  const expressions =
    question.method === "graph"
      ? question.curves.map((curve) => curve.latex ?? curve.entry)
      : (question.latex ?? question.entries);
  const firstHint = slider
    ? "Use k as the slider. Move it to compare the intersections of the two graphs."
    : question.topic === TILDE_TOPIC
      ? "Start with the input list. A list lets Desmos compare the two expressions at several values."
      : question.method === "graph"
        ? "Put each equation on its own line. Use the graph to find the point or compare how the curves meet."
        : question.table
          ? "Add a table and enter the numbers from the question in columns x₁ and y₁."
          : "Enter the data as a list. Then use a new line for the calculation.";
  const hintEntries = slider
    ? [slider.name + "=" + slider.start, ...entries]
    : question.topic === TILDE_TOPIC
      ? entries.slice(0, -1)
      : entries;
  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <section className="lab-card p-6">
        <div className="flex flex-wrap justify-between gap-2">
          <span className="lab-eyebrow text-tomato">
            {question.topic}
            {question.method === "data" && question.advanced && question.topic !== "Advanced"
              ? " · Advanced"
              : ""}
          </span>
          <span className="text-sm text-muted-foreground">
            {position.toLocaleString("en-US")} / {count.toLocaleString("en-US")}
          </span>
        </div>
        <h2 className="mt-3 font-display text-3xl">{question.title}</h2>
        <p className="mt-4 break-words leading-7">{formatMathNotation(question.prompt)}</p>
        {question.method === "data" && question.table && <PracticeTable question={question} />}
        {slider && <p className="mt-2 text-sm text-muted-foreground">Enter the value of k.</p>}
        <form
          className="mt-5 flex flex-wrap items-end gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            setResult(desmosAnswerMatches(answer, question.answer) ? "correct" : "retry");
          }}
        >
          {countQuestion ? (
            <fieldset className="grid w-full gap-2">
              <legend className="mb-2 text-sm font-semibold">Your answer</legend>
              {["0", "1", "2", "infinitely many"].map((option, index) => (
                <label
                  key={option}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-line px-3 py-2 text-sm"
                >
                  <input
                    type="radio"
                    name="solution-count"
                    value={option}
                    checked={answer === option}
                    required
                    onChange={() => {
                      setAnswer(option);
                      setResult(undefined);
                    }}
                  />
                  <strong aria-hidden="true">{"ABCD"[index]}</strong>
                  {option === "infinitely many" ? "Infinitely many" : option}
                </label>
              ))}
            </fieldset>
          ) : (
            <label className="grid gap-1 text-sm font-semibold">
              Your answer
              <input
                className="lab-input max-w-48"
                type="text"
                value={answer}
                required
                onChange={(event) => {
                  setAnswer(event.target.value);
                  setResult(undefined);
                }}
              />
            </label>
          )}
          <button type="submit" className="lab-button">
            Check answer
          </button>
        </form>
        {result && (
          <p className="mt-3 text-sm" role="status">
            {result === "correct" ? "Correct." : "Try again or open the worked solution."}
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          {hints === undefined && (
            <button
              type="button"
              className="lab-button-secondary"
              onClick={() => {
                setCalculator("blank");
                setHints(1);
                setReveal(false);
              }}
            >
              Start Desmos Coach
            </button>
          )}
          <button
            type="button"
            className="lab-button-secondary"
            aria-expanded={Boolean(calculator)}
            onClick={() => setCalculator(calculator ? undefined : slider ? "starter" : "blank")}
          >
            <Calculator size={17} />{" "}
            {calculator ? "Close calculator" : slider ? "Open slider setup" : "Open Desmos"}
          </button>
          <button
            type="button"
            className="lab-button-secondary"
            aria-expanded={reveal}
            onClick={() => setReveal(!reveal)}
          >
            {reveal ? "Hide solution" : "Show worked solution"}
          </button>
        </div>
        {hints !== undefined && (
          <section className="mt-4 rounded-xl border border-line p-4">
            <h3 className="font-semibold">Desmos Coach</h3>
            <p className="mt-2 text-sm">
              Type each entry in the calculator yourself, then use your result to check the answer
              above.
            </p>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm" aria-live="polite">
              <li>{firstHint}</li>
              {hintEntries.slice(0, hints - 1).map((entry, index) => (
                <li key={index}>
                  Enter{" "}
                  <code>
                    {formatMathNotation(entry.replaceAll("x_1", "x₁").replaceAll("y_1", "y₁"))}
                  </code>{" "}
                  on its own line.
                </li>
              ))}
              {hints > hintEntries.length && (
                <li>
                  {slider
                    ? slider.instruction
                    : question.topic === TILDE_TOPIC
                      ? "Read the fitted parameter or evaluate the requested expression. For a bound question, vary d and use the exact vertex relationship to check the limit."
                      : "Use the calculator output to answer the question. Check whether it asks for a count, a coordinate, or a value."}
                </li>
              )}
            </ol>
            <div className="mt-3 flex flex-wrap gap-2">
              {hints <= hintEntries.length && (
                <button
                  type="button"
                  className="lab-button-secondary"
                  onClick={() => setHints(hints + 1)}
                >
                  Next hint
                </button>
              )}
              <button
                type="button"
                className="lab-button-secondary"
                onClick={() => setHints(undefined)}
              >
                Close coach
              </button>
            </div>
          </section>
        )}
        {calculator && (
          <DesmosGraph
            className="mt-4"
            compact
            expressions={calculator === "blank" ? [] : expressions}
            slider={
              slider && calculator !== "blank"
                ? {
                    ...slider,
                    start: calculator === "worked" ? Number(question.answer) : slider.start,
                  }
                : undefined
            }
            table={
              calculator === "worked" && question.method === "data" ? question.table : undefined
            }
          />
        )}
      </section>
      {reveal && (
        <section className="lab-card min-w-0 p-6">
          <h2 className="font-display text-2xl">Worked solution</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6">
            <li>
              {question.method === "data" && question.table
                ? "Add a table in Desmos. Enter the two columns as x₁ and y₁, then enter these expressions."
                : "Type each expression on a separate line in Desmos."}
              <div className="mt-2 grid gap-1">
                {entries.map((entry, index) => (
                  <code key={entry} className="break-words rounded-md bg-ink/5 px-3 py-1">
                    {question.method === "graph" && (
                      <span
                        aria-hidden="true"
                        className="mr-2 inline-block size-2 rounded-full"
                        style={{ backgroundColor: SERIES[index % SERIES.length] }}
                      />
                    )}
                    {formatMathNotation(entry.replaceAll("x_1", "x₁").replaceAll("y_1", "y₁"))}
                  </code>
                ))}
              </div>
            </li>
            {question.method === "data" ? (
              question.steps.map((step) => <li key={step}>{formatMathNotation(step)}</li>)
            ) : (
              <li>{question.read}</li>
            )}
            {question.method === "graph" && !countQuestion && !slider && (
              <li>
                At ({question.point.join(", ")}), the requested value is{" "}
                <strong>{question.answer}</strong>.
              </li>
            )}
          </ol>
          {(question.method === "data" || countQuestion || slider) && (
            <p className="mt-4 rounded-xl border border-line p-3 text-sm">
              Answer <strong className="ml-1">{question.answer}</strong>
            </p>
          )}
          {question.method === "graph" && <GraphImage question={question} />}
          <button
            type="button"
            className="lab-button-secondary mt-4"
            onClick={() => setCalculator("worked")}
          >
            {slider
              ? "Load solved slider in Desmos"
              : question.method === "graph"
                ? "Load equations in Desmos"
                : "Load worked setup in Desmos"}
          </button>
        </section>
      )}
    </div>
  );
}

function PracticeTable({ question }: { question: DataQuestion }) {
  const { table, headers = ["x", "y"] } = question;
  if (!table) return null;
  return (
    <table className="mt-4 w-full max-w-sm border-collapse text-left text-sm tabular-nums">
      <caption className="sr-only">Data for this problem</caption>
      <thead className="bg-ink/5">
        <tr>
          {headers.map((header) => (
            <th key={header} scope="col" className="border border-line px-3 py-2">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.x.map((value, index) => (
          <tr key={value}>
            <td className="border border-line px-3 py-2">{value}</td>
            <td className="border border-line px-3 py-2">{table.y[index]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function GraphImage({ question }: { question: GraphQuestion }) {
  const [image, setImage] = useState("");
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 760;
    canvas.height = 430;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const [x, y] = question.point;
    const width = canvas.width;
    const height = canvas.height;
    const xStep = 2;
    const yStep = y > 150 ? 20 : y > 50 ? 10 : y > 15 ? 4 : 2;
    const xMin = x - 10;
    const yMin = y - 5 * yStep;
    const px = (value: number) => ((value - xMin) * width) / 20;
    const py = (value: number) => height - ((value - yMin) * height) / (10 * yStep);
    function segment(x1: number, y1: number, x2: number, y2: number) {
      ctx!.beginPath();
      ctx!.moveTo(x1, y1);
      ctx!.lineTo(x2, y2);
      ctx!.stroke();
    }
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "#dbe3ed";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#4c5a6e";
    ctx.font = "15px system-ui";
    for (let value = x - 4 * xStep; value <= x + 4 * xStep; value += xStep) {
      segment(px(value), 0, px(value), height);
      ctx.fillText(String(value), px(value) + 4, height - 8);
    }
    for (let value = y - 4 * yStep; value <= y + 4 * yStep; value += yStep) {
      segment(0, py(value), width, py(value));
      ctx.fillText(String(value), 5, py(value) - 4);
    }
    ctx.strokeStyle = "#768397";
    ctx.lineWidth = 1.5;
    if (px(0) >= 0 && px(0) <= width) segment(px(0), 0, px(0), height);
    if (py(0) >= 0 && py(0) <= height) segment(0, py(0), width, py(0));
    ctx.lineWidth = 4;
    question.curves.forEach((curve, index) => {
      ctx.strokeStyle = SERIES[index % SERIES.length]!;
      ctx.beginPath();
      let previous = NaN;
      for (let pixel = 0; pixel <= width; pixel += 1) {
        const next = py(curve.y(xMin + (20 * pixel) / width));
        if (!Number.isFinite(next) || next < -height || next > 2 * height) {
          previous = NaN;
          continue;
        }
        if (!Number.isFinite(previous) || Math.abs(next - previous) > height / 2)
          ctx.moveTo(pixel, next);
        else ctx.lineTo(pixel, next);
        previous = next;
      }
      ctx.stroke();
    });
    ctx.font = "bold 21px system-ui";
    for (const [markX, markY] of question.solutionPoints ?? [question.point]) {
      ctx.fillStyle = "#182336";
      ctx.strokeStyle = "#fff";
      ctx.beginPath();
      ctx.arc(px(markX), py(markY), 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fill();
      const label = "(" + markX + ", " + markY + ")";
      const labelWidth = ctx.measureText(label).width + 15;
      const labelX = Math.min(px(markX) + 12, width - labelWidth);
      ctx.fillStyle = "#fff";
      ctx.fillRect(labelX, py(markY) - 38, labelWidth, 29);
      ctx.fillStyle = "#182336";
      ctx.fillText(label, labelX + 7, py(markY) - 17);
    }
    setImage(canvas.toDataURL("image/png"));
  }, [question]);
  return image ? (
    <img
      src={image}
      width={760}
      height={430}
      alt={
        "Worked graph of " +
        question.curves
          .map((curve) => curve.entry.replaceAll("sqrt(", "square root of ("))
          .join(" and ") +
        (question.solutionPoints
          ? ". " + question.read
          : " with the solution point (" + question.point.join(", ") + ") marked.")
      }
      className="mt-5 h-auto w-full rounded-xl border border-line"
    />
  ) : null;
}
