import type { ReactNode } from "react";
import { CoordinatePlot } from "./CoordinatePlot";
import type { ExamFigure } from "@/lib/exam-bank";
import { mathNumbersV20 } from "@/lib/v20-wording";

function Label({
  x,
  y,
  children,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "middle" | "start" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill="currentColor"
      stroke="none"
      fontSize="13"
      fontStyle={typeof children === "string" && /^[A-Za-z]$/.test(children) ? "italic" : undefined}
    >
      {typeof children === "string" || typeof children === "number"
        ? mathNumbersV20(String(children))
        : children}
    </text>
  );
}

function describe(figure: ExamFigure) {
  switch (figure.kind) {
    case "image":
    case "coordinate":
      return figure.description;
    case "bars":
      return `Bar graph titled ${figure.title}: ${figure.bars.map((bar) => `${bar.label}, ${bar.value}`).join("; ")}.`;
    case "table":
      return `Table titled ${figure.title}.`;
    case "scatter":
      return `Scatterplot of ${figure.yLabel} against ${figure.xLabel} with ${figure.points.length} points and a line of best fit, y = ${figure.slope}x + ${figure.intercept}.`;
    case "histogram":
      return `Histogram titled ${figure.title}. ${figure.counts.map((c, i) => `${figure.edges[i]} to ${figure.edges[i + 1]}: ${c}`).join("; ")}.`;
    case "line":
      return `Line graph titled ${figure.title}: ${figure.points.map((p) => `${p.label}, ${p.value}`).join("; ")}.`;
    case "boxplot":
      return `Box plots titled ${figure.title}. ${figure.boxes.map((b) => `${b.label}: minimum ${b.values[0]}, first quartile ${b.values[1]}, median ${b.values[2]}, third quartile ${b.values[3]}, maximum ${b.values[4]}`).join(". ")}.`;
    case "right-triangle":
      if (figure.vertices && !figure.vertical && !figure.base)
        return `Right triangle ${figure.vertices.join("")} with the right angle at ${figure.vertices[1]}.`;
      if (figure.altitudeSegments)
        return `Right triangle with an altitude to its hypotenuse, dividing it into segments ${figure.altitudeSegments.join(" and ")}.`;
      if (figure.incircle)
        return `Right triangle with legs ${figure.vertical} and ${figure.base}. A circle touches all three sides.`;
      return `Right triangle with legs ${figure.vertical} and ${figure.base} and hypotenuse ${figure.hypotenuse}.`;
    case "cone":
      return [
        "Right circular cone.",
        figure.radius && "Radius " + figure.radius + ".",
        figure.height && "Height " + figure.height + ".",
        figure.slant && "Slant height " + figure.slant + ".",
      ]
        .filter(Boolean)
        .join(" ");
    case "square-pyramid":
      return (
        "Right square pyramid with base side " +
        figure.side +
        " and face slant height " +
        figure.slant +
        "."
      );
    case "right-tetrahedron":
      return `Triangular pyramid with perpendicular edges labeled ${figure.legs[0]}, ${figure.legs[1]}, and ${figure.height} at one corner.`;
    case "rectangle":
      return `Rectangle with length ${figure.length} and width ${figure.width}.`;
    case "inscribed-square":
      return (
        "Right triangle with legs " +
        figure.vertical +
        " and " +
        figure.base +
        ". A square at the right angle touches the hypotenuse."
      );
    case "sector":
      return `Circle with radius ${figure.radius} and a sector with a central angle of ${figure.angle} degrees.`;
    case "circle":
      return `Circle with radius ${figure.radius}.`;
    case "annulus-chord":
      return `Two concentric circles. A chord of the outer circle, length ${figure.chord}, is tangent to the inner circle. A perpendicular radius meets its midpoint.`;
    case "chord-triangle":
      return `Circle with center C and radius ${figure.radius}. A horizontal chord PQ lies ${figure.centerBelowChord ? "above" : "below"} C. Segments CP and CQ form a triangle.`;
    case "triangle":
      return `Triangle ABC, with angles at A, B, and C labeled ${figure.angles.join(", ")}, respectively.`;
    case "parallel":
      return `Two parallel lines cut by a transversal, with corresponding angles labeled ${figure.first} and ${figure.second}.`;
    case "triangle-parallel":
      return "Triangle ABC. Point D lies on side AB and point E lies on side AC, and segment DE is parallel to side BC.";
    case "linked-triangles":
      return `Equilateral triangle with side length ${figure.side} and its altitude drawn. The altitude is the shorter leg of a right triangle with acute angles 30° and 60°.`;
  }
}

/** Up to five evenly spaced round-number ticks from 0 to max. */
function niceTicks(max: number) {
  const raw = max / 4;
  const power = 10 ** Math.floor(Math.log10(raw || 1));
  const step = [1, 2, 5, 10].map((m) => m * power).find((s) => s >= raw) ?? raw;
  const ticks: number[] = [];
  for (let t = 0; t <= max + 1e-9; t += step) ticks.push(Number(t.toFixed(4)));
  return ticks;
}

/** Every multiple of step from `from` to max (v22 data figures, read exactly). */
function stepTicks(max: number, step: number, from = 0) {
  const ticks: number[] = [];
  for (let t = from; t <= max + 1e-9; t += step) ticks.push(Number(t.toFixed(4)));
  return ticks;
}

function Small({
  x,
  y,
  children,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: string | number;
  anchor?: "middle" | "start" | "end";
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill="currentColor" stroke="none" fontSize="9.5">
      {mathNumbersV20(String(children))}
    </text>
  );
}

function SideLabel({ children }: { children: string }) {
  return (
    <text
      transform="translate(11 88) rotate(-90)"
      textAnchor="middle"
      fill="currentColor"
      stroke="none"
      fontSize="10.5"
    >
      {children}
    </text>
  );
}

/** v22: vertical value axis with a gridline at every step and labels that stay legible. */
function ValueGrid({ top, step, y }: { top: number; step: number; y: (v: number) => number }) {
  const grid = stepTicks(top, step);
  const every = grid.length > 9 ? 2 : 1;
  return (
    <>
      {grid.map((t, i) => (
        <g key={t}>
          <path d={`M45 ${y(t)}H305`} strokeWidth="0.6" opacity="0.22" />
          {i % every === 0 && (
            <Small x={39} y={y(t) + 3} anchor="end">
              {t}
            </Small>
          )}
        </g>
      ))}
    </>
  );
}

function marks(figure: ExamFigure) {
  switch (figure.kind) {
    case "image":
    case "coordinate":
      return null;
    case "table":
      return null;
    case "inscribed-square": {
      const base = 216;
      const vertical = (base * figure.vertical) / figure.base;
      const side = (base * vertical) / (base + vertical);
      return (
        <>
          <path d={"M50 " + (138 - vertical) + "V138h" + base + "Z"} />
          <rect
            x={50}
            y={138 - side}
            width={side}
            height={side}
            fill="currentColor"
            fillOpacity="0.15"
          />
          <Label x={34} y={138 - vertical / 2}>
            {figure.vertical}
          </Label>
          <Label x={158} y={157}>
            {figure.base}
          </Label>
        </>
      );
    }
    case "bars": {
      const top = Math.max(...figure.bars.map((bar) => bar.value)) || 1;
      const ticks = niceTicks(top * 1.2);
      const ceiling = Math.max(top, ticks.at(-1) ?? top);
      const slot = 250 / figure.bars.length;
      return (
        <>
          <Label x={160} y={15}>
            {figure.title}
          </Label>
          <path d="M45 28V160H305" />
          {ticks.map((t) => (
            <g key={t}>
              <path d={`M45 ${160 - (112 * t) / ceiling}H305`} strokeWidth="0.6" opacity="0.22" />
              <text
                x="39"
                y={164 - (112 * t) / ceiling}
                textAnchor="end"
                fill="currentColor"
                stroke="none"
                fontSize="10"
              >
                {mathNumbersV20(String(t))}
              </text>
            </g>
          ))}
          {figure.bars.map((bar, index) => {
            const height = (bar.value / ceiling) * 112;
            const x = 52 + index * slot + slot * 0.18;
            const width = slot * 0.64;
            return (
              <g key={bar.label}>
                <rect
                  x={x}
                  y={160 - height}
                  width={width}
                  height={height}
                  fill="currentColor"
                  fillOpacity="0.28"
                />
                <text
                  x={x + width / 2}
                  y={171}
                  textAnchor="middle"
                  fill="currentColor"
                  stroke="none"
                  fontSize="10.5"
                >
                  {bar.label.split(" ").map((word, line) => (
                    <tspan key={`${word}-${line}`} x={x + width / 2} dy={line ? 11 : 0}>
                      {word}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}
        </>
      );
    }
    case "scatter": {
      const maxX = Math.max(...figure.points.map(([x]) => x)) + 1;
      const highest = Math.max(
        ...figure.points.map(([, y]) => y),
        figure.slope * maxX + figure.intercept,
      );
      // v22: an explicit yStep draws a gridline at every step so a point's value can be read.
      const step = figure.yStep;
      const maxY = step ? Math.ceil(highest / step) * step : highest;
      const px = (x: number) => 45 + (x / maxX) * 255;
      const py = (y: number) => 155 - (y / maxY) * 135;
      const xTicks = niceTicks(maxX);
      const yGrid = step ? stepTicks(maxY, step) : niceTicks(maxY);
      const yTicks = step ? yGrid.filter((_, i) => yGrid.length <= 8 || i % 2 === 0) : yGrid;
      return (
        <>
          <path d="M45 15V155H305" />
          <g strokeWidth="0.6" opacity="0.22">
            {xTicks.map((t) => (
              <path key={`gx${t}`} d={`M${px(t)} 20V155`} />
            ))}
            {yGrid.map((t) => (
              <path key={`gy${t}`} d={`M45 ${py(t)}H300`} />
            ))}
          </g>
          {xTicks.map((t) => (
            <g key={`x${t}`}>
              <path d={`M${px(t)} 155v4`} />
              <text
                x={px(t)}
                y={168}
                textAnchor="middle"
                fill="currentColor"
                stroke="none"
                fontSize="9.5"
              >
                {t}
              </text>
            </g>
          ))}
          {yTicks.map((t) => (
            <g key={`y${t}`}>
              <path d={`M41 ${py(t)}h4`} />
              <text
                x={38}
                y={py(t) + 3}
                textAnchor="end"
                fill="currentColor"
                stroke="none"
                fontSize="9.5"
              >
                {t}
              </text>
            </g>
          ))}
          <path
            d={`M${px(0)} ${py(figure.intercept)}L${px(maxX)} ${py(figure.slope * maxX + figure.intercept)}`}
          />
          {figure.points.map(([x, y]) => (
            <circle
              key={`${x}-${y}`}
              cx={px(x)}
              cy={py(y)}
              r="3.2"
              fill="currentColor"
              stroke="none"
            />
          ))}
          <Label x={175} y={182}>
            {figure.xLabel}
          </Label>
          <text
            transform="translate(12 88) rotate(-90)"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize="11"
          >
            {figure.yLabel}
          </text>
        </>
      );
    }
    case "histogram": {
      const top = Math.max(2, Math.ceil((Math.max(...figure.counts) + 1) / 2) * 2);
      const y = (v: number) => 150 - (v / top) * 124;
      const w = 252 / figure.counts.length;
      return (
        <>
          <Label x={175} y={13}>
            {figure.title}
          </Label>
          <ValueGrid top={top} step={1} y={y} />
          {figure.counts.map((c, i) => (
            <rect
              key={`h${i}`}
              x={48 + i * w}
              y={y(c)}
              width={w}
              height={150 - y(c)}
              fill="currentColor"
              fillOpacity="0.28"
              strokeWidth="1"
            />
          ))}
          <path d="M45 24V150H305" />
          {figure.edges.map((e, i) => (
            <Small key={`e${i}`} x={48 + i * w} y={161}>
              {e}
            </Small>
          ))}
          <Label x={175} y={180}>
            {figure.xLabel}
          </Label>
          <SideLabel>{figure.yLabel}</SideLabel>
        </>
      );
    }
    case "line": {
      const highest = Math.max(...figure.points.map((p) => p.value));
      const top = (Math.floor(highest / figure.yStep) + 1) * figure.yStep;
      const y = (v: number) => 150 - (v / top) * 124;
      const x = (i: number) => 62 + (i * 228) / Math.max(1, figure.points.length - 1);
      return (
        <>
          <Label x={175} y={13}>
            {figure.title}
          </Label>
          <ValueGrid top={top} step={figure.yStep} y={y} />
          <path d="M45 24V150H305" />
          <path d={figure.points.map((p, i) => `${i ? "L" : "M"}${x(i)} ${y(p.value)}`).join("")} />
          {figure.points.map((p, i) => (
            <g key={p.label}>
              <circle cx={x(i)} cy={y(p.value)} r="3" fill="currentColor" stroke="none" />
              <path d={`M${x(i)} 150v4`} />
              {/* Labels are years or names, never grouped with commas. */}
              <text
                x={x(i)}
                y={163}
                textAnchor="middle"
                fill="currentColor"
                stroke="none"
                fontSize="9.5"
              >
                {p.label}
              </text>
            </g>
          ))}
          <Label x={175} y={180}>
            {figure.xLabel}
          </Label>
          <SideLabel>{figure.yLabel}</SideLabel>
        </>
      );
    }
    case "boxplot": {
      const { min, max, step } = figure.axis;
      const x = (v: number) => 72 + ((v - min) / (max - min)) * 228;
      const ticks = stepTicks(max, step, min);
      const every = ticks.length > 13 ? 2 : 1;
      const rowY = (i: number) => 32 + ((i + 0.5) * 104) / figure.boxes.length;
      return (
        <>
          <Label x={186} y={13}>
            {figure.title}
          </Label>
          {ticks.map((t, i) => (
            <g key={`t${t}`}>
              <path d={`M${x(t)} 22V142`} strokeWidth="0.6" opacity="0.22" />
              <path d={`M${x(t)} 142v4`} />
              {i % every === 0 && (
                <Small x={x(t)} y={157}>
                  {t}
                </Small>
              )}
            </g>
          ))}
          <path d={`M${x(min)} 142H${x(max)}`} />
          {figure.boxes.map((box, i) => {
            const [lo, q1, med, q3, hi] = box.values.map(x) as [
              number,
              number,
              number,
              number,
              number,
            ];
            const c = rowY(i);
            return (
              <g key={box.label}>
                <Small x={64} y={c + 3} anchor="end">
                  {box.label}
                </Small>
                <path
                  d={`M${lo} ${c}H${q1}M${q3} ${c}H${hi}M${lo} ${c - 7}v14M${hi} ${c - 7}v14`}
                />
                <rect
                  x={q1}
                  y={c - 12}
                  width={q3 - q1}
                  height={24}
                  fill="currentColor"
                  fillOpacity="0.12"
                />
                <path d={`M${med} ${c - 12}v24`} strokeWidth="2.2" />
              </g>
            );
          })}
          <Label x={186} y={178}>
            {figure.axisLabel}
          </Label>
        </>
      );
    }
    case "right-triangle":
      return (
        <>
          <path
            d={
              figure.incircle
                ? "M80 25.5V138H230Z M80 126H92V138"
                : "M80 28V138H250Z M80 126H92V138"
            }
          />
          {figure.altitudeSegments && (
            <>
              <path
                d="M80 138L130.17 60.46 M125.81 67.18L132.53 71.54L136.89 64.82"
                strokeDasharray="4 3"
              />
              <Label x={116} y={37}>
                {figure.altitudeSegments[0]}
              </Label>
              <Label x={210} y={93}>
                {figure.altitudeSegments[1]}
              </Label>
            </>
          )}
          {figure.incircle && <circle cx="117.5" cy="100.5" r="37.5" />}
          <Label x={60} y={88}>
            {figure.vertical}
          </Label>
          <Label x={165} y={156}>
            {figure.base}
          </Label>
          <Label x={178} y={74}>
            {figure.hypotenuse}
          </Label>
          {figure.vertices && (
            <>
              <Label x={72} y={30}>
                {figure.vertices[0]}
              </Label>
              <Label x={72} y={152}>
                {figure.vertices[1]}
              </Label>
              <Label x={259} y={152}>
                {figure.vertices[2]}
              </Label>
            </>
          )}
        </>
      );
    case "cone":
      return (
        <>
          <path d="M68 132L160 22L252 132 M68 132a92 20 0 0 0 184 0" />
          {figure.cutRatio && (
            <path
              d={`M${160 - 92 * figure.cutRatio} ${22 + 110 * figure.cutRatio}H${160 + 92 * figure.cutRatio}`}
              strokeDasharray="4 3"
            />
          )}
          <path d="M68 132a92 20 0 0 1 184 0 M160 22V132H252" strokeDasharray="5 4" />
          <Label x={150} y={90} anchor="end">
            {figure.height}
          </Label>
          <Label x={204} y={149}>
            {figure.radius}
          </Label>
          <Label x={212} y={69} anchor="start">
            {figure.slant}
          </Label>
        </>
      );
    case "square-pyramid":
      return (
        <>
          <path d="M55 151L119 102L263 102L206 151Z M55 151L156 20L206 151 M156 20L263 102" />
          <path d="M156 20L119 102 M156 20V127H131" strokeDasharray="5 4" />
          <path d="M156 20L131 151" />
          <Label x={122} y={88} anchor="end">
            {figure.slant}
          </Label>
          <Label x={131} y={172}>
            {figure.side}
          </Label>
        </>
      );
    case "right-tetrahedron":
      return (
        <>
          <path d="M70 154L131 21L272 121Z" fill="currentColor" fillOpacity="0.06" />
          <path d="M70 154L137 109L272 121 M137 109L131 21" strokeDasharray="5 4" />
          <path
            d="M137 109l11 1v-11l-11-1z M137 98l-8 5v11l8-5 M129 103l11 1 8-5"
            fill="var(--paper, white)"
          />
          <Label x={100} y={114} anchor="end">
            {figure.legs[0]}
          </Label>
          <Label x={208} y={108}>
            {figure.legs[1]}
          </Label>
          <Label x={145} y={63} anchor="start">
            {figure.height}
          </Label>
        </>
      );
    case "rectangle":
      return (
        <>
          <rect x="70" y="35" width="180" height="90" />
          <Label x={160} y={146}>
            {figure.length}
          </Label>
          <Label x={50} y={84}>
            {figure.width}
          </Label>
        </>
      );
    case "sector": {
      const radians = (figure.angle * Math.PI) / 180;
      const x = 160 + 62 * Math.cos(radians);
      const y = 82 - 62 * Math.sin(radians);
      return (
        <>
          <circle cx="160" cy="82" r="62" />
          <path d={`M160 82H222A62 62 0 ${figure.angle > 180 ? 1 : 0} 0 ${x} ${y}Z`} fill="none" />
          <circle cx="160" cy="82" r="2.5" fill="currentColor" stroke="none" />
          <Label x={149} y={97}>
            O
          </Label>
          <Label x={194} y={98}>
            {figure.radius}
          </Label>
          <Label x={160 + 32 * Math.cos(radians / 2)} y={82 - 32 * Math.sin(radians / 2)}>
            {figure.angle}°
          </Label>
        </>
      );
    }
    case "circle":
      return (
        <>
          <circle cx="160" cy="80" r="62" />
          <path d="M160 80H222" />
          <circle cx="160" cy="80" r="2.8" fill="currentColor" stroke="none" />
          <Label x={150} y={96}>
            O
          </Label>
          <Label x={191} y={73}>
            {figure.radius}
          </Label>
        </>
      );
    case "annulus-chord":
      return (
        <>
          <circle cx="160" cy="87" r="65" />
          <circle cx="160" cy="87" r="39" />
          <path d="M108 48H212 M108 48L160 87L212 48 M160 87V48" />
          <path d="M160 58H170V48" />
          <circle cx="160" cy="87" r="2.5" fill="currentColor" />
          <Label x={160} y={38}>
            {figure.chord}
          </Label>
          <Label x={160} y={106}>
            C
          </Label>
        </>
      );
    case "chord-triangle": {
      const chordY = 87 + (figure.centerBelowChord ? -1 : 1) * 65 * figure.offsetRatio;
      const dx = Math.sqrt(65 ** 2 - (chordY - 87) ** 2);
      return (
        <>
          <circle cx="160" cy="87" r="65" />
          <path d={`M${160 - dx} ${chordY}L160 87L${160 + dx} ${chordY}Z`} />
          <circle cx="160" cy="87" r="2.5" fill="currentColor" />
          <Label x={160} y={figure.centerBelowChord ? 106 : 77}>
            C
          </Label>
          <Label x={143 - dx} y={chordY + 5}>
            P
          </Label>
          <Label x={177 + dx} y={chordY + 5}>
            Q
          </Label>
        </>
      );
    }
    case "triangle":
      return (
        <>
          <path d="M60 130H262L128 48Z" />
          <Label x={48} y={141}>
            A
          </Label>
          <Label x={274} y={141}>
            B
          </Label>
          <Label x={128} y={39}>
            C
          </Label>
          <Label x={85} y={162}>
            {figure.angles[0]}
          </Label>
          <Label x={235} y={162}>
            {figure.angles[1]}
          </Label>
          <Label x={128} y={16}>
            {figure.angles[2]}
          </Label>
        </>
      );
    case "parallel":
      return (
        <>
          <path d="M40 52H285 M40 118H285 M105 150L215 20" />
          <Label x={205} y={45} anchor="start">
            {figure.first}
          </Label>
          <Label x={150} y={111} anchor="start">
            {figure.second}
          </Label>
        </>
      );
    case "triangle-parallel": {
      const r = Math.min(0.85, Math.max(0.15, figure.ratio));
      const [d, e] = [
        [150 - 110 * r, 26 + 136 * r],
        [150 + 130 * r, 26 + 136 * r],
      ] as const;
      return (
        <>
          <path d="M150 26L40 162H280Z" />
          <path d={`M${d[0]} ${d[1]}H${e[0]}`} />
          <Label x={150} y={17}>
            A
          </Label>
          <Label x={30} y={175}>
            B
          </Label>
          <Label x={290} y={175}>
            C
          </Label>
          <Label x={d[0] - 12} y={d[1] + 4}>
            D
          </Label>
          <Label x={e[0] + 12} y={e[1] + 4}>
            E
          </Label>
        </>
      );
    }
    case "linked-triangles":
      return (
        <>
          <path d="M40 165H140L90 78.4Z" />
          <path d="M90 78.4V165" strokeDasharray="5 4" />
          <path d="M90 78.4H240L90 165" />
          <path d="M100 78.4V88.4H90 M80 165V155H90" strokeWidth="1.1" />
          <Label x={58} y={122} anchor="end">
            {figure.side}
          </Label>
          <Label x={212} y={92} anchor="end">
            30°
          </Label>
          <Label x={99} y={148} anchor="start">
            60°
          </Label>
        </>
      );
  }
}

export function ExamFigureView({ figure }: { figure: ExamFigure }) {
  if (figure.kind === "image") {
    if (!/^\/(?:__local-question-art|published-question-art)\/[a-z0-9-]+\.webp$/.test(figure.src)) return null;
    return (
      <img
        className="my-4 h-auto max-w-full rounded-md bg-white"
        src={figure.src}
        alt={figure.description}
      />
    );
  }
  if (figure.kind === "coordinate") return <CoordinatePlot figure={figure} />;
  if (figure.kind === "table") {
    return (
      <figure
        className="my-4 w-full max-w-[460px] overflow-x-auto sat-figure-paper"
        style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
      >
        <figcaption className="mb-1 text-center text-sm">{figure.title}</figcaption>
        <table className="w-full border-collapse text-sm font-normal">
          <thead>
            <tr>
              {figure.columns.map((column, index) => (
                <th
                  key={index}
                  scope="col"
                  className={`border border-current/60 px-2 py-1 text-center font-normal ${/^(?:[a-z]|[a-z]\([a-z]\))$/.test(column) ? "italic" : ""}`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {figure.rows.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="border border-current/60 px-2 py-1 text-center font-normal"
                >
                  {mathNumbersV20(row.label)}
                </th>
                {row.values.map((value, index) => (
                  <td key={index} className="border border-current/60 px-2 py-1 text-center">
                    {mathNumbersV20(String(value))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
    );
  }
  const data = ["bars", "scatter", "histogram", "line", "boxplot"].includes(figure.kind);
  // Bar labels put one word on each line; two lines fit, so make room for any more.
  const labelLines =
    figure.kind === "bars" ? Math.max(...figure.bars.map((bar) => bar.label.split(" ").length)) : 0;
  const height = 185 + Math.max(0, labelLines - 2) * 11;
  return (
    <figure
      className="my-4 w-full max-w-[360px] sat-figure-paper"
      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
    >
      <svg
        className="block h-auto w-full"
        viewBox={`0 0 320 ${height}`}
        role="img"
        aria-label={describe(figure)}
        stroke="currentColor"
        fill="none"
        strokeWidth="1.65"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {marks(figure)}
      </svg>
      {!data && !["circle", "sector", "chord-triangle"].includes(figure.kind) && (
        <figcaption className="text-center text-xs opacity-80">
          Figure not drawn to scale.
        </figcaption>
      )}
    </figure>
  );
}
