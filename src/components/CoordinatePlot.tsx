import { useId } from "react";
import type { ExamFigure } from "@/lib/exam-bank";

export function CoordinatePlot({
  figure,
}: {
  figure: Extract<ExamFigure, { kind: "coordinate" }>;
}) {
  const clip = "coordinate-" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const [xmin, xmax] = figure.xRange,
    [ymin, ymax] = figure.yRange;
  const x = (v: number) => 40 + (250 * (v - xmin)) / (xmax - xmin);
  const y = (v: number) => 170 - (140 * (v - ymin)) / (ymax - ymin);
  const xticks = Array.from({ length: 13 }, (_, i) => xmin + ((xmax - xmin) * i) / 12);
  const yticks = Array.from({ length: 13 }, (_, i) => ymin + ((ymax - ymin) * i) / 12);
  const shade = figure.shade;
  return (
    <svg
      className="my-3 block h-auto w-full max-w-[360px]"
      viewBox="0 0 320 200"
      role="img"
      aria-label={figure.description}
    >
      <defs>
        <clipPath id={clip}>
          <rect x="40" y="30" width="250" height="140" />
        </clipPath>
      </defs>
      <g stroke="currentColor" fill="none" strokeWidth="0.7" opacity="0.22">
        {xticks.map((v) => (
          <path key={v} d={`M${x(v)} 30V170`} />
        ))}
        {yticks.map((v) => (
          <path key={v} d={`M40 ${y(v)}H290`} />
        ))}
      </g>
      <g clipPath={`url(#${clip})`}>
        {shade &&
          (shade.axis === "y" ? (
            <rect
              x="40"
              y={shade.positive ? 30 : y(shade.value)}
              width="250"
              height={shade.positive ? y(shade.value) - 30 : 170 - y(shade.value)}
              fill="currentColor"
              opacity="0.14"
            />
          ) : (
            <rect
              x={shade.positive ? x(shade.value) : 40}
              y="30"
              width={shade.positive ? 290 - x(shade.value) : x(shade.value) - 40}
              height="140"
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
      <g stroke="currentColor" strokeWidth="1.2">
        <path d={`M40 ${y(0)}H299 M${x(0)} 178V22`} />
      </g>
      <g fill="currentColor" fontSize="11" textAnchor="middle">
        {xticks
          .filter((v, i) => v !== 0 && i % 2 === 0)
          .map((v) => (
            <text key={v} x={x(v)} y={Math.min(188, y(0) + 15)}>
              {Number(v.toFixed(1))}
            </text>
          ))}
        {yticks
          .filter((v, i) => v !== 0 && i % 2 === 0)
          .map((v) => (
            <text key={v} x={x(0) - 12} y={y(v) + 4}>
              {Number(v.toFixed(1))}
            </text>
          ))}
        <text x={x(0) - 9} y={y(0) + 14}>
          0
        </text>
        <text x="306" y={y(0) + 5}>
          x
        </text>
        <text x={x(0) + 11} y="20">
          y
        </text>
      </g>
    </svg>
  );
}
