import { useId } from "react";
import type { ExamFigure } from "@/lib/exam-bank";
import { mathNumbersV20 } from "@/lib/v20-wording";
/** Integer grid steps of 1, 2, 5, 10, ...; labels occupy every second grid line. */
export function coordinateTicks(min: number, max: number) {
  const raw = Math.max(1, (max - min) / 20);
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((n) => n * power).find((n) => n >= raw)!;
  const ticks: number[] = [];
  for (let n = Math.ceil(min / step); n <= Math.floor(max / step); n++) ticks.push(n * step);
  return { step, ticks };
}
function gridWindow(min: number, max: number): [number, number] {
  min = Math.min(0, min);
  max = Math.max(0, max);
  let step = coordinateTicks(min, max).step;
  while (Math.ceil(max / step) - Math.floor(min / step) > 20)
    step = coordinateTicks(0, step * 20 + 1).step;
  const low = Math.floor(min / step);
  const extra = 20 - (Math.ceil(max / step) - low);
  const start = (low - Math.floor(extra / 2)) * step;
  return [start, start + 20 * step];
}
export function CoordinatePlot({
  figure,
}: {
  figure: Extract<
    ExamFigure,
    {
      kind: "coordinate";
    }
  >;
}) {
  const id = "coordinate-" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const [xmin, xmax] = gridWindow(...figure.xRange);
  const [ymin, ymax] = gridWindow(...figure.yRange);
  const x = (v: number) => 44 + (240 * (v - xmin)) / (xmax - xmin || 1);
  const y = (v: number) => 266 - (240 * (v - ymin)) / (ymax - ymin || 1);
  const xt = coordinateTicks(xmin, xmax),
    yt = coordinateTicks(ymin, ymax);
  const shade = figure.shade;
  const patch = {
    paintOrder: "stroke" as const,
    stroke: "white",
    strokeWidth: 4,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg
      className="my-3 block h-auto w-full max-w-[360px] sat-figure-paper"
      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
      viewBox="0 0 320 310"
      role="img"
      aria-label={figure.description}
    >
      <defs>
        <clipPath id={id}>
          <rect x="44" y="26" width="240" height="240" />
        </clipPath>
        <marker
          id={`${id}-arrow`}
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0L8 4L0 8Z" fill="currentColor" />
        </marker>
      </defs>
      <g stroke="currentColor" fill="none" strokeWidth="0.6" opacity="0.18">
        {xt.ticks.map((v) => (
          <path key={v} d={`M${x(v)} 26V266`} />
        ))}
        {yt.ticks.map((v) => (
          <path key={v} d={`M44 ${y(v)}H284`} />
        ))}
      </g>
      <g clipPath={`url(#${id})`}>
        {shade &&
          (shade.axis === "y" ? (
            <rect
              x="44"
              y={shade.positive ? 26 : y(shade.value)}
              width="240"
              height={Math.max(0, shade.positive ? y(shade.value) - 26 : 266 - y(shade.value))}
              fill="currentColor"
              opacity="0.14"
            />
          ) : (
            <rect
              x={shade.positive ? x(shade.value) : 44}
              y="26"
              width={Math.max(0, shade.positive ? 284 - x(shade.value) : x(shade.value) - 44)}
              height="240"
              fill="currentColor"
              opacity="0.14"
            />
          ))}
        {figure.plots.map((plot, i) => (
          <polyline
            key={i}
            points={plot.points.map(([a, b]) => `${x(a)},${y(b)}`).join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray={plot.dashed ? "6 4" : undefined}
          />
        ))}
        {figure.dots?.map(([a, b], i) => (
          <circle key={i} cx={x(a)} cy={y(b)} r="3" fill="currentColor" />
        ))}
      </g>
      <g stroke="currentColor" strokeWidth="1.2" markerEnd={`url(#${id}-arrow)`}>
        <path d={`M44 ${y(0)}H293`} />
        <path d={`M${x(0)} 266V17`} />
      </g>
      <g fill="currentColor" fontSize="11" textAnchor="middle">
        {xt.ticks
          .filter((v) => v !== 0 && Math.round(v / xt.step) % 2 === 0)
          .map((v) => (
            <text key={v} x={x(v)} y={y(0) + 16} style={patch}>
              {mathNumbersV20(String(v))}
            </text>
          ))}
        {yt.ticks
          .filter((v) => v !== 0 && Math.round(v / yt.step) % 2 === 0)
          .map((v) => (
            <text key={v} x={x(0) - 13} y={y(v) + 4} style={patch}>
              {mathNumbersV20(String(v))}
            </text>
          ))}
        <g fontStyle="italic">
          <text x={x(0) - 10} y={y(0) + 16} style={patch}>
            O
          </text>
          <text x="303" y={y(0) + 4}>
            x
          </text>
          <text x={x(0) + 12} y="16">
            y
          </text>
        </g>
      </g>
    </svg>
  );
}
