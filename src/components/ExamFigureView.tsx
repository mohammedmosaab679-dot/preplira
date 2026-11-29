import type { ReactNode } from "react";
import type { ExamFigure } from "@/lib/exam-bank";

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
    <text x={x} y={y} textAnchor={anchor} fill="currentColor" stroke="none" fontSize="13">
      {children}
    </text>
  );
}

function describe(figure: ExamFigure) {
  switch (figure.kind) {
    case "bars":
      return `Bar graph titled ${figure.title}: ${figure.bars.map((bar) => `${bar.label}, ${bar.value}`).join("; ")}.`;
    case "scatter":
      return `Scatterplot of ${figure.yLabel} against ${figure.xLabel} with ${figure.points.length} points and a line of best fit, y = ${figure.slope}x + ${figure.intercept}.`;
    case "right-triangle":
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
      return `Circle with radius ${figure.radius} and a shaded sector with a central angle of ${figure.angle} degrees.`;
    case "circle":
      return `Circle with radius ${figure.radius}.`;
    case "chord-triangle":
      return `Circle with center C and radius ${figure.radius}. A horizontal chord PQ lies ${figure.centerBelowChord ? "above" : "below"} C. Segments CP and CQ form a triangle.`;
    case "triangle":
      return `Triangle with angles labeled ${figure.angles.join(", ")}.`;
    case "parallel":
      return `Two parallel lines cut by a transversal, with corresponding angles labeled ${figure.first} and ${figure.second}.`;
  }
}

function marks(figure: ExamFigure) {
  switch (figure.kind) {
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
      const slot = 250 / figure.bars.length;
      return (
        <>
          <Label x={160} y={15}>
            {figure.title}
          </Label>
          <path d="M45 28V160H305" />
          {figure.bars.map((bar, index) => {
            const height = (bar.value / top) * 112;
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
                <Label x={x + width / 2} y={154 - height}>
                  {bar.value}
                </Label>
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
      const maxY = Math.max(
        ...figure.points.map(([, y]) => y),
        figure.slope * maxX + figure.intercept,
      );
      const px = (x: number) => 45 + (x / maxX) * 255;
      const py = (y: number) => 155 - (y / maxY) * 135;
      return (
        <>
          <path d="M45 15V155H305" />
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
          <Label x={175} y={176}>
            {figure.xLabel}
          </Label>
          <Label x={48} y={12} anchor="start">
            {figure.yLabel}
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
        </>
      );
    case "cone":
      return (
        <>
          <path d="M68 132L160 22L252 132 M68 132a92 20 0 0 0 184 0" />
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
          <path
            d={`M160 82H222A62 62 0 ${figure.angle > 180 ? 1 : 0} 0 ${x} ${y}Z`}
            fill="currentColor"
            fillOpacity="0.2"
          />
          <Label x={194} y={98}>
            {figure.radius}
          </Label>
          <Label x={142} y={76} anchor="end">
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
          <Label x={191} y={73}>
            {figure.radius}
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
          <path d="M60 138H262L128 30Z" />
          <Label x={86} y={130}>
            {figure.angles[0]}
          </Label>
          <Label x={228} y={130}>
            {figure.angles[1]}
          </Label>
          <Label x={130} y={60}>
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
  }
}

export function ExamFigureView({ figure }: { figure: ExamFigure }) {
  const data = figure.kind === "bars" || figure.kind === "scatter";
  return (
    <figure className="my-4 w-full max-w-[360px]">
      <svg
        className="block h-auto w-full"
        viewBox="0 0 320 185"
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
      {!data && (
        <figcaption className="text-center text-xs opacity-80">
          Figure not drawn to scale.
        </figcaption>
      )}
    </figure>
  );
}
