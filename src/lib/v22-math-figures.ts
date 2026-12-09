import type { ExamFigure, ExamQuestion } from "./exam-bank";

// Realism v22 overlay: geometry items that a real Digital SAT would illustrate get a figure.
// Shared templates are untouched; every label is copied from the delivered prompt, and the
// asked-for length is left blank so the figure never shows the answer. Apply this to the
// final v22 prompt (after mathWordingV22's number and notation changes).

const N = String.raw`(\d+(?:,\d{3})*(?:\.\d+)?)`;
const num = (s: string) => Number(s.replace(/,/g, ""));
const re = (source: string) => new RegExp("^" + source.replace(/ /g, String.raw`\s+`) + "$");

type Rule = { pattern: RegExp; figure: (g: [string, string]) => ExamFigure | undefined };

const RULES: Rule[] = [
  {
    // Legs given, hypotenuse asked.
    pattern: re(
      String.raw`A right triangle has legs of lengths ${N} and ${N}\. What is the length of its hypotenuse\?`,
    ),
    figure: ([a, b]) => {
      const [short, long] = num(a) <= num(b) ? [a, b] : [b, a];
      return { kind: "right-triangle", vertical: short, base: long, hypotenuse: "" };
    },
  },
  {
    // Ladder against a wall: hypotenuse and ground distance given, wall height asked.
    pattern: re(
      String.raw`A ${N}-foot ladder leans against a vertical wall with its base ${N} feet from the wall on level ground\. How many feet above the ground does the ladder touch the wall\?`,
    ),
    figure: ([ladder, base]) => ({
      kind: "right-triangle",
      vertical: "",
      base,
      hypotenuse: ladder,
    }),
  },
  {
    // Altitude to the hypotenuse with both segment lengths given. The drawing's upper
    // segment is the shorter one.
    pattern: re(
      String.raw`In a right triangle, the altitude to the hypotenuse divides the hypotenuse into segments of lengths ${N} and ${N}\. (?:What is the length of the (?:longer|shorter) leg of the triangle\?|What is the length of the altitude\?|What is the area of the triangle\?)`,
    ),
    figure: ([p, q]) => ({
      kind: "right-triangle",
      vertical: "",
      base: "",
      hypotenuse: "",
      altitudeSegments: num(p) <= num(q) ? [p, q] : [q, p],
    }),
  },
  {
    // Degree-measure sector.
    pattern: re(
      String.raw`A sector has radius ${N} and central angle ${N}°\. Its area is aπ, where a is a constant\. What is the value of a\?`,
    ),
    figure: ([r, angle]) => {
      const deg = num(angle);
      return deg > 0 && deg < 360 ? { kind: "sector", radius: r, angle: deg } : undefined;
    },
  },
  {
    // Rectangle with both sides given, area asked.
    pattern: re(
      String.raw`A rectangle is ${N} meters wide and ${N} meters long\. What is the area, in square meters\?`,
    ),
    figure: ([wide, long]) => ({ kind: "rectangle", length: long, width: wide }),
  },
  {
    // Rectangle with perimeter and length given: only the length is labeled.
    pattern: re(
      String.raw`A rectangular garden has a perimeter of ${N} feet\. Its length is ${N} feet\. What is the area of the garden, in square feet\?`,
    ),
    figure: ([, long]) => ({ kind: "rectangle", length: long, width: "" }),
  },
  {
    // Incircle of a right triangle; no lengths are drawn, so nothing can be revealed.
    pattern: re(
      String.raw`A right triangle has area ${N} square units\. A circle of radius ${N} is tangent to all three sides inside the triangle\. What is the length of the triangle’s hypotenuse\?`,
    ),
    figure: () => ({
      kind: "right-triangle",
      vertical: "",
      base: "",
      hypotenuse: "",
      incircle: true,
    }),
  },
  {
    // Round 4: similar triangles cut by DE parallel to BC. Letters only; D sits at AD/AB.
    pattern: re(
      String.raw`Triangle ABC has an area of [\d,]+ square units\. Point D lies on AB and point E lies on AC so that DE is parallel to BC and AD/AB = (\d+)/(\d+)\. What is the area of quadrilateral DBCE, in square units\?`,
    ),
    figure: ([p, q]) => {
      const ratio = num(p) / num(q);
      return ratio > 0 && ratio < 1 ? { kind: "triangle-parallel", ratio } : undefined;
    },
  },
  {
    // Round 4: linked triangles. Only the given side and angles; the altitude and the
    // asked-for hypotenuse stay unlabeled.
    pattern: re(
      String.raw`An equilateral triangle has side length (\d+√3)\. Its altitude is also the shorter leg of a second right triangle whose acute angles measure 30° and 60°\. What is the hypotenuse length of the second triangle\?`,
    ),
    figure: ([side]) => ({ kind: "linked-triangles", side }),
  },
];

// Round 4: a bare circle labeled "r" beside a coordinate item adds nothing, and an accurate
// circle on a grid would show the radius (the answer). v22 drops it.
const CIRCLE_THROUGH_POINTS = re(
  String.raw`A circle has center \(h, [−-]?\d+\) and passes through \([−-]?\d+, [−-]?\d+\) and \([−-]?\d+, [−-]?\d+\)\. Its area is cπ square units\. What is (?:the value of )?c\?`,
);

export function addFigureV22(q: ExamQuestion): ExamQuestion {
  if (q.section !== "math") return q;
  const prompt = q.prompt.trim();
  if (q.figure?.kind === "circle" && CIRCLE_THROUGH_POINTS.test(prompt)) {
    const { figure: _drop, ...rest } = q;
    return rest;
  }
  if (q.figure) return q;
  for (const rule of RULES) {
    const m = prompt.match(rule.pattern);
    if (!m) continue;
    const figure = rule.figure([m[1] ?? "", m[2] ?? ""]);
    return figure ? { ...q, figure } : q;
  }
  return q;
}
