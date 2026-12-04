import type { ReactNode } from "react";
import type { ExamQuestion } from "@/lib/exam-bank";
import { ExamFigureView } from "@/components/ExamFigureView";
import { deliveryFrequency, mathModuleTwoParameters } from "@/lib/math-module-two";
import { mathVariantParameters } from "@/lib/math-practice-variants";

type Sketch = [description: string, marks: ReactNode];

function label(x: number, y: number, text: string | number, anchor: "middle" | "start" = "middle") {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill="currentColor"
      stroke="none"
      fontSize="12"
      fontFamily="Georgia, Times New Roman, serif"
      paintOrder="stroke"
      strokeWidth="3"
      style={{ stroke: "white" }}
    >
      {text}
    </text>
  );
}

function rightTriangle(
  vertical: number | string,
  base: number | string,
  second?: ReactNode,
): Sketch {
  return [
    `Right triangle with leg lengths ${vertical} and ${base}${second ? ", alongside a similar triangle" : ""}.`,
    <>
      <path d="M55 26V130H170Z M55 120H65V130" />
      {label(32, 83, vertical)}
      {label(108, 150, base)}
      {second}
    </>,
  ];
}

function rectangle(width: number, length: number): Sketch {
  return [
    `Rectangle with width ${width} and length ${length}.`,
    <>
      <rect x="76" y="35" width="151" height="86" />
      {label(151, 145, length)}
      {label(48, 83, width)}
    </>,
  ];
}

function chordInCircle(kind: string, a: number, b: number): Sketch {
  const center =
    kind === "circle-chord" ? `(${a}, ${b})` : `(0, ${kind === "parallel-chords" ? b : 2 * a})`;
  const triangle = kind === "slope-constrained-chord";
  const chordHeight = triangle ? 57 : 49;
  const chordHalf = Math.sqrt(61 ** 2 - (80 - chordHeight) ** 2);
  const left = 150 - chordHalf;
  const right = 150 + chordHalf;
  return [
    `Circle with center ${center} and a horizontal chord above the center.${triangle ? " The chord endpoints P and Q connect to the lowest point of the circle." : ""}`,
    <>
      <circle cx="150" cy="80" r="61" />
      <path d={`M${left} ${chordHeight}H${right}${triangle ? "L150 141Z" : ""}`} />
      <circle cx="150" cy="80" r="2.8" fill="currentColor" stroke="none" />
      {label(160, 98, center, "start")}
      {triangle && label(left - 15, chordHeight + 5, "P")}
      {triangle && label(right + 15, chordHeight + 5, "Q")}
      {kind === "parallel-chords" && label(150, chordHeight - 7, 8 * a)}
    </>,
  ];
}

function sketchFor(family: string, a: number, b: number): Sketch | undefined {
  switch (family) {
    case "box-plot-spread": {
      const first = [a + 1, a + 3, a + 5, a + 8, a + 11];
      const second = [a, a + 2, a + 5 + b / 2, a + 7 + b, a + 10 + b];
      const x = (value: number) => 48 + 8.2 * value;
      const box = ([min, lower, median, upper, max]: number[], y: number) => (
        <>
          <path
            d={`M${x(min!)} ${y - 9}v18 M${x(min!)} ${y}H${x(lower!)} M${x(upper!)} ${y}H${x(max!)} M${x(max!)} ${y - 9}v18`}
          />
          <rect x={x(lower!)} y={y - 13} width={x(upper!) - x(lower!)} height="26" />
          <path d={`M${x(median!)} ${y - 13}v26`} />
        </>
      );
      return [
        `Delivery times, from minimum through first quartile, median, third quartile, and maximum. Set A: ${first.join(", ")}. Set B: ${second.join(", ")}.`,
        <>
          {label(24, 46, "Set A")}
          {label(24, 91, "Set B")}
          {box(first, 42)}
          {box(second, 87)}
          <path d={`M${x(0)} 118H${x(30)}`} />
          {Array.from({ length: 31 }, (_, value) => (
            <g key={value}>
              <path d={`M${x(value)} 118v${value % 5 ? 3 : 6}`} />
              {value % 5 === 0 && label(x(value), 140, value)}
            </g>
          ))}
          {label(171, 157, "Minutes")}
        </>,
      ];
    }
    case "geometry":
      return rightTriangle(3 * a, 4 * a);
    case "right-triangle-area":
      return rightTriangle(3 * a, 4 * a, <path d="M220 59V130H293Z M220 121H229V130" />);
    case "rotated-dilation":
      return rightTriangle(
        3 * a,
        4 * a,
        <>
          <path d="M209 128H304L244 82.17Z" />
          <path d="M238 90L246 96L252 88" />
          <path d="M244 82.17V128" strokeDasharray="4 4" />
        </>,
      );
    case "rectangle":
      return rectangle(a, a + b);
    case "scale-units":
      return rectangle(2 * a, 3 * a);
    case "similar-windows":
      return [
        `Two similar rectangular windows of widths ${2 * a + 1} and ${(2 * a + 1) * (b - 1)}.`,
        <>
          <rect x="40" y="53" width="65" height="54" />
          <rect x="152" y="26" width="121" height="100" />
          {label(72, 128, 2 * a + 1)}
          {label(212, 147, (2 * a + 1) * (b - 1))}
        </>,
      ];
    case "similar":
      return [
        `Two similar polygons with a labeled side of ${a} on the smaller one.`,
        <>
          <path d="M25 108L44 63H94L112 108Z M154 108L183 35H254L284 108Z" />
          {label(68, 130, a)}
        </>,
      ];
    case "frustum":
      return [
        `Frustum of a circular cone with height ${b}, upper radius ${a + 2}, and lower radius ${a + 3}.`,
        <>
          <ellipse cx="139" cy="39" rx="49" ry="14" />
          <path d="M90 39L64 119 M188 39L214 119 M64 119A75 20 0 0 0 214 119" />
          <path d="M64 119A75 20 0 0 1 214 119 M139 39V119" strokeDasharray="4 4" />
          <path d="M139 39H188 M139 119H214 M230 39V119 M225 39H235 M225 119H235" />
          {label(162, 35, a + 2)}
          {label(177, 114, a + 3)}
          {label(244, 83, b, "start")}
        </>,
      ];
    case "inscribed-circle":
      return [
        `Right triangle with an inscribed circle tangent to all three sides. Its radius is ${b * (a + b)}.`,
        <>
          <path d="M53 22V132H253Z M53 123H62V132" />
          <circle cx="94" cy="91" r="41" />
          <path d="M94 91H53" />
          {label(74, 85, b * (a + b))}
        </>,
      ];
    case "inscribed-rectangle":
      return [
        "A rectangle is inscribed in a circle. Its dashed diagonal passes through the center.",
        <>
          <circle cx="150" cy="80" r="64" />
          <rect x="94" y="49" width="112" height="62" />
          <path d="M94 111L206 49" strokeDasharray="4 4" />
          {label(150, 104, "L")}
          {label(195, 85, "W")}
        </>,
      ];
    case "nonlinear-chords":
      return [
        `Circle with parallel chords of lengths ${2 * (a + 1)} and ${2 * (a + b + 1)} on opposite sides of the center.`,
        <>
          <circle cx="150" cy="80" r="66" />
          <path d="M106 31H194L212 103H88Z" />
          <circle cx="150" cy="80" r="2.8" fill="currentColor" stroke="none" />
          {label(150, 49, 2 * (a + 1))}
          {label(150, 122, 2 * (a + b + 1))}
        </>,
      ];
    case "circle-chord":
    case "parallel-chords":
    case "slope-constrained-chord":
      return chordInCircle(family, a, b);
    case "circle-tangent":
      return [
        `Circle centered at (${a}, ${b}) with a tangent at (${a + 3}, ${b + 4}).`,
        <>
          <circle cx="122" cy="83" r="55" />
          <path d="M122 83L155 39 M112 7L247 108" />
          <circle cx="122" cy="83" r="2.8" fill="currentColor" stroke="none" />
          <circle cx="155" cy="39" r="2.8" fill="currentColor" stroke="none" />
          {label(122, 106, `(${a}, ${b})`)}
          {label(173, 32, `(${a + 3}, ${b + 4})`, "start")}
        </>,
      ];
    case "slope-area":
      return [
        "Two parallel lines make right triangles with the positive coordinate axes.",
        <>
          <path d="M42 148V17L38 23 M42 17L46 23 M25 131H288L282 127 M288 131L282 135" />
          <path d="M42 32L251 131 M42 82L146.5 131" />
          {label(31, 23, "y")}
          {label(288, 151, "x")}
          {label(31, 149, "O")}
        </>,
      ];
    case "sector-change": {
      const angle = 30 + 10 * b;
      const radians = (angle * Math.PI) / 180;
      const endX = 150 + 66 * Math.cos(radians);
      const endY = 80 - 66 * Math.sin(radians);
      const innerX = 150 + 38 * Math.cos(radians);
      const innerY = 80 - 38 * Math.sin(radians);
      return [
        `Two concentric circles with a shaded annular sector and a central angle of ${angle} degrees.`,
        <>
          <circle cx="150" cy="80" r="66" />
          <circle cx="150" cy="80" r="38" />
          <path
            fill="currentColor"
            fillOpacity=".18"
            d={`M216 80A66 66 0 0 0 ${endX} ${endY}L${innerX} ${innerY}A38 38 0 0 1 188 80Z`}
          />
          <path d={`M${endX} ${endY}L150 80H216`} />
          {label(173, 72, `${angle}°`)}
        </>,
      ];
    }
    case "panel-area-difference": {
      const width = 2 * a + b;
      const height = b + 4;
      const point = 40 + (220 * a) / width;
      return [
        `Rectangle of width ${width} and height ${height}. A point ${a} units from the top left corner connects to both bottom corners.`,
        <>
          <rect x="40" y="34" width="220" height="92" />
          <path d={`M40 126L${point} 34L260 126`} />
          {label((40 + point) / 2, 24, a)}
          {label(150, 146, width)}
          {label(279, 83, height)}
        </>,
      ];
    }
    case "sides-from-perimeter": {
      const short = a + b;
      const second = short + 3;
      return [
        `A triangle with sides ${short}, ${second}, and ${short + 5}, beside a similar triangle.`,
        <>
          <path d="M26 116L77 41L143 116Z M175 116L226 41L292 116Z" />
          {label(42, 76, short)}
          {label(119, 73, second)}
          {label(85, 139, short + 5)}
        </>,
      ];
    }
    case "trig-area":
      return [
        `Right triangle ABC, with the right angle at C and hypotenuse AB of length ${5 * a}; a separate rectangle has width ${b}.`,
        <>
          <path d="M45 30V124H163Z M45 114H55V124 M145 124A18 18 0 0 1 149 113" />
          {label(39, 22, "B")}
          {label(35, 140, "C")}
          {label(177, 130, "A")}
          {label(116, 71, 5 * a)}
          <rect x="209" y="58" width="65" height="66" />
          {label(241, 145, b)}
        </>,
      ];
    case "square-circle-equation":
      return [
        "A square circumscribed around a circle. Each side touches the circle once.",
        <>
          <rect x="91" y="21" width="118" height="118" />
          <circle cx="150" cy="80" r="59" />
          <circle cx="150" cy="80" r="2.6" fill="currentColor" stroke="none" />
        </>,
      ];
    case "negative-root-branch":
      return [
        `Circle centered at (${2 * b}, −${a}), crossed by the vertical line x = ${3 * b}.`,
        <>
          <circle cx="143" cy="80" r="58" />
          <path d="M174 11V149" />
          <circle cx="143" cy="80" r="2.8" fill="currentColor" stroke="none" />
          <circle cx="174" cy="31" r="2.8" fill="currentColor" stroke="none" />
          <circle cx="174" cy="129" r="2.8" fill="currentColor" stroke="none" />
          {label(132, 101, `(${2 * b}, −${a})`)}
          {label(184, 25, `x = ${3 * b}`, "start")}
        </>,
      ];
    case "dilated-circle":
      return [
        `Circle A is inside circle B. Both are centered at (${a}, −${b}).`,
        <>
          <circle cx="150" cy="80" r="38" />
          <circle cx="150" cy="80" r="65" />
          <circle cx="150" cy="80" r="2.6" fill="currentColor" stroke="none" />
          {label(150, 101, `(${a}, −${b})`)}
          {label(150, 66, "A")}
          {label(150, 34, "B")}
        </>,
      ];
    case "similar-angle-labels":
      return [
        `Similar triangles ABC and DEF. The angles of ABC are labeled ${20 + 3 * a} degrees, x degrees, and 2x plus ${4 + b} degrees. EF is extended past F to G.`,
        <>
          <path d="M31 113L64 35L139 113Z M174 113L199 53L257 113Z M257 113L286 143" />
          {label(25, 131, "A")}
          {label(63, 25, "B")}
          {label(141, 131, "C")}
          {label(171, 131, "D")}
          {label(199, 43, "E")}
          {label(257, 131, "F")}
          {label(298, 151, "G")}
          {label(50, 106, `${20 + 3 * a}°`)}
          {label(66, 60, "x°")}
          {label(108, 101, `(2x + ${4 + b})°`)}
        </>,
      ];
    case "triangle-altitude-ratio":
      return [
        `Triangle ABC is right at B. AB is ${2 * b}. The altitude BD is perpendicular to AC.`,
        <>
          <path d="M50 130L110 35.13L260 130Z M110 35.13V130 M110 120H120V130" />
          <path d="M104.66 43.58L113.11 48.92L118.45 40.47" />
          {label(46, 150, "A")}
          {label(110, 25, "B")}
          {label(263, 150, "C")}
          {label(110, 150, "D")}
          {label(70, 77, 2 * b)}
        </>,
      ];
    case "tangent-spheres":
      return [
        "Cross-section of two spheres touching at P. The diameters AP and PB join to form AB.",
        <>
          <circle cx="116" cy="78" r="59" />
          <circle cx="208" cy="78" r="33" />
          <path d="M57 78H241" />
          <ellipse cx="116" cy="78" rx="59" ry="16" strokeDasharray="5 5" opacity=".6" />
          <ellipse cx="208" cy="78" rx="33" ry="10" strokeDasharray="5 5" opacity=".6" />
          {label(44, 83, "A")}
          {label(175, 98, "P")}
          {label(254, 83, "B")}
        </>,
      ];
    case "volume-similarity":
      return [
        "Illustration of two geometrically similar solids, one smaller and one larger.",
        <>
          <path d="M40 75H99V123H40Z M40 75L55 63H114V111L99 123 M99 75L114 63" />
          <path d="M154 62H257V135H154Z M154 62L176 43H279V116L257 135 M257 62L279 43" />
          {label(74, 145, "Smaller")}
          {label(204, 155, "Larger")}
        </>,
      ];
  }
  return undefined;
}

/** True when GeometryDiagram will draw a figure, table or diagram for this question. */
export function rendersDiagram(
  question: Pick<
    ExamQuestion,
    "id" | "section" | "artwork" | "skill" | "figure" | "diagramSourceId" | "choiceFigures"
  >,
) {
  if (question.figure || question.choiceFigures?.length) return true;
  if (
    question.section !== "math" ||
    question.artwork ||
    !/geometry|trigonometry|data analysis/i.test(question.skill)
  )
    return false;
  const match = /^(math|variant-math|module-two)-(.+)-(\d+)$/.exec(
    question.diagramSourceId ?? question.id,
  );
  if (!match) return false;
  const [, source, family, number] = match;
  if (family === "weighted-frequency-mean" || family === "frequency-table-median") return true;
  const index = Number(number) - 1;
  const [a, b] =
    source === "module-two"
      ? mathModuleTwoParameters(index)
      : source === "variant-math"
        ? mathVariantParameters(index)
        : [index + 1, 0];
  return Boolean(sketchFor(family!, a, b));
}

export function GeometryDiagram({
  question,
}: {
  question: Pick<
    ExamQuestion,
    "id" | "section" | "artwork" | "skill" | "figure" | "diagramSourceId"
  >;
}) {
  if (question.figure) return <ExamFigureView figure={question.figure} />;
  if (
    question.section !== "math" ||
    question.artwork ||
    !/geometry|trigonometry|data analysis/i.test(question.skill)
  ) {
    return null;
  }
  const match = /^(math|variant-math|module-two)-(.+)-(\d+)$/.exec(
    question.diagramSourceId ?? question.id,
  );
  if (!match) return null;
  // Plain rectangles add no information to these words-only questions.
  if (match[2] === "rectangle" || match[2] === "scale-units") return null;

  const [, source, family, number] = match;
  const index = Number(number) - 1;
  const [a, b] =
    source === "module-two"
      ? mathModuleTwoParameters(index)
      : source === "variant-math"
        ? mathVariantParameters(index)
        : [index + 1, 0];
  if (family === "weighted-frequency-mean" || family === "frequency-table-median") {
    return (
      <table className="my-4 w-full max-w-xs text-left text-sm">
        <caption className="sr-only">Repair times and frequencies</caption>
        <thead className="border-b border-line">
          <tr>
            <th scope="col" className="p-2">
              Time (minutes)
            </th>
            <th scope="col" className="p-2">
              Frequency
            </th>
          </tr>
        </thead>
        <tbody>
          {deliveryFrequency(a, b).map(([time, frequency]) => (
            <tr key={time} className="border-b border-line">
              <td className="p-2">{time}</td>
              <td className="p-2">{frequency}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  const sketch = sketchFor(family!, a, b);
  if (!sketch) return null;

  const [description, marks] = sketch;
  return (
    <figure className="my-4 w-full max-w-[340px] sat-figure-paper">
      <svg
        className="block h-auto w-full"
        viewBox="0 0 320 160"
        role="img"
        aria-label={description}
        stroke="currentColor"
        fill="none"
        strokeWidth="1.65"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {marks}
      </svg>
      {family !== "box-plot-spread" && (
        <figcaption className="text-center text-xs opacity-80">
          Figure not drawn to scale.
        </figcaption>
      )}
    </figure>
  );
}
