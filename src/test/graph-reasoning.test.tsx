import { expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { GRAPH_QUESTION_SHAPES } from "@/lib/graph-question-shapes";
import { COMPARISON_READING } from "@/lib/comparison-reading";
import { CoordinatePlot } from "@/components/CoordinatePlot";
import {
  advanceExam,
  createFreeExam,
  prepareRealisticExam,
  examQuestions,
} from "@/lib/exam-engine";
import { gradeCreditExam } from "@/lib/exam-credits";
import { rwType } from "@/lib/realism-audit";
import type { ExamFigure } from "@/lib/exam-bank";
type Plot = Extract<ExamFigure, { kind: "coordinate" }>;
const shape = (key: string) => GRAPH_QUESTION_SHAPES.find((s) => s.key.endsWith(key))!;
it("has four distinct graph alternatives and valid keys across seeds", () => {
  for (let seed = 0; seed < 1000; seed++)
    for (const s of GRAPH_QUESTION_SHAPES) {
      const q = s.make(seed, [...s.difficulties][0]!, false)!;
      expect(new Set(q.choices).size, s.key).toBe(4);
      expect(q.choices[Number(q.answer)], s.key).toBeTruthy();
      if (q.choiceFigures)
        expect(new Set(q.choiceFigures.map((f) => JSON.stringify(f))).size, s.key).toBe(4);
    }
});
it("matches inequality direction and strictness, independently of choice rotation", () => {
  for (let seed = 0; seed < 100; seed++) {
    const q = shape("half-plane").make(seed, "foundation", false)!;
    const [symbol, k] = q.prompt.match(/y ([≥≤><]) (\d+)/)!.slice(1);
    const f = q.choiceFigures![Number(q.answer)] as Plot;
    expect(f.shade).toEqual({
      axis: "y",
      value: Number(k),
      positive: symbol === ">" || symbol === "≥",
    });
    expect(f.plots[0]!.dashed).toBe(symbol === ">" || symbol === "<");
  }
});
it("matches graph points to the stated line and transformation", () => {
  for (let seed = 0; seed < 100; seed++) {
    const q = shape("line-equation").make(seed, "standard", false)!;
    const [, m, b] = q.prompt.match(/y = (\d+)x \+ (\d+)/)!;
    const f = q.choiceFigures![Number(q.answer)] as Plot;
    for (const [x, y] of f.plots[0]!.points) expect(y).toBe(Number(m) * x + Number(b));
    const t = shape("transformed-line").make(seed, "advanced", false)!;
    const nums = t.prompt.match(/\d+/g)!.map(Number);
    const [a, c, h, k] = nums;
    for (const [x, y] of (t.choiceFigures![Number(t.answer)] as Plot).plots[0]!.points)
      expect(y).toBe(-(a! * (x - h!) + c!) + k!);
  }
});
it("computes residual differences from the displayed observed points", () => {
  const results = new Set<string>();
  for (let seed = 0; seed < 100; seed++)
    for (const typed of [false, true]) {
      const q = shape("residual-comparison").make(seed, "advanced", typed)!;
      const f = q.figure as Plot;
      const b = f.plots[0]!.points[0]![1];
      const [first, second] = f.dots!.slice(1, 3);
      const expected = first![1] - first![0] - b - (second![1] - second![0] - b);
      expect(Number(typed ? q.answer : q.choices[Number(q.answer)])).toBe(expected);
      results.add(String(expected));
    }
  expect(results.size).toBeGreaterThan(3);
});
it("renders accessible graphs with separate clipping identifiers for choices", () => {
  const q = shape("half-plane").make(1, "foundation", false)!;
  const html = renderToStaticMarkup(
    <div>
      {q.choiceFigures!.map((f, i) => (
        <CoordinatePlot key={i} figure={f as Plot} />
      ))}
    </div>,
  );
  expect((html.match(/role="img"/g) || []).length).toBe(4);
  const ids = [...html.matchAll(/<clipPath id="([^"]+)"/g)].map((m) => m[1]);
  expect(new Set(ids).size).toBe(4);
  expect(html).toContain('aria-label="A ');
  expect(html).toContain('stroke-dasharray="6 4"');
});
it("includes qualified English reasoning with full-sentence distractors", () => {
  for (const q of COMPARISON_READING) {
    const count = q.passage.split(/\s+/).length;
    expect(count).toBeGreaterThanOrEqual(70);
    expect(count).toBeLessThanOrEqual(150);
    expect(new Set(q.choices).size).toBe(4);
    expect(Math.max(...q.choices.map((c) => c.split(/\s+/).length))).toBeLessThanOrEqual(50);
    expect(rwType(q)).not.toBe("words");
  }
  expect(COMPARISON_READING.some((q) => q.choices.some((c) => c.split(/\s+/).length > 30))).toBe(
    true,
  );
});
it("retains server grading for saved v5 exams after the v6 release", () => {
  let e = prepareRealisticExam(createFreeExam("full", 52, 0), 5);
  while (e.stage < 5) {
    for (const q of e.modules[e.stage] ?? []) e.answers[q.id] = q.answer;
    e = advanceExam(e, 0);
  }
  const qs = examQuestions(e);
  expect(qs.every((q) => q.id.startsWith("realism-v5-"))).toBe(true);
  expect(
    gradeCreditExam({
      mode: e.mode!,
      seed: e.seed,
      adaptive: e.adaptive !== false,
      answers: e.answers,
      questionIds: qs.map((q) => q.id),
    }).correct,
  ).toBe(98);
});
