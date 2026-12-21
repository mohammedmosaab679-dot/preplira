import { describeFigure, type TrackFigure } from "@/lib/track-figure";

const W = 440;
const H = 290;

/** A curve through the points that never overshoots them (monotone cubic). */
function curve(points: [number, number][]): string {
  const n = points.length;
  const slope = points.slice(1).map(([x, y], i) => (y - points[i]![1]) / (x - points[i]![0]));
  const tangent = points.map((_, i) => {
    if (i === 0) return slope[0]!;
    if (i === n - 1) return slope[n - 2]!;
    const [a, b] = [slope[i - 1]!, slope[i]!];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${x},${y}`;
      const [px, py] = points[i - 1]!;
      const third = (x - px) / 3;
      return `C${px + third},${py + tangent[i - 1]! * third} ${x - third},${y - tangent[i]! * third} ${x},${y}`;
    })
    .join(" ");
}

function Lines({ figure }: { figure: Extract<TrackFigure, { kind: "lines" }> }) {
  const { x, y } = figure;
  const box = { left: 58, right: W - 20, top: 12, bottom: H - 46 };
  const px = (v: number) => box.left + ((v - x.min) / (x.max - x.min)) * (box.right - box.left);
  const py = (v: number) => box.bottom - ((v - y.min) / (y.max - y.min)) * (box.bottom - box.top);
  const ticks = (a: typeof x) =>
    Array.from({ length: Math.round((a.max - a.min) / a.step) + 1 }, (_, i) =>
      Number((a.min + i * a.step).toFixed(6)),
    );
  const text = (v: number) => String(v).replace("-", "−");
  const middle = (box.top + box.bottom) / 2;
  return (
    <>
      {ticks(y).map((v) => (
        <g key={v}>
          <line x1={box.left} x2={box.right} y1={py(v)} y2={py(v)} opacity={0.18} />
          <text x={box.left - 8} y={py(v) + 4} textAnchor="end">
            {text(v)}
          </text>
        </g>
      ))}
      {!figure.hideXTicks &&
        ticks(x).map((v) => (
          <g key={v}>
            <line x1={px(v)} x2={px(v)} y1={box.top} y2={box.bottom} opacity={0.18} />
            <text x={px(v)} y={box.bottom + 17} textAnchor="middle">
              {text(v)}
            </text>
          </g>
        ))}
      <path d={`M${box.left},${box.top}V${box.bottom}H${box.right}`} fill="none" />
      {figure.series.map((s) => {
        const points = s.points.map(([a, b]) => [px(a), py(b)] as [number, number]);
        return (
          <g key={s.label}>
            <path
              d={figure.smooth ? curve(points) : `M${points.map((p) => p.join(",")).join("L")}`}
              fill="none"
              strokeWidth={2.4}
              strokeDasharray={s.dash ? "7 5" : undefined}
            />
            <text x={px(s.at[0])} y={py(s.at[1])} fontWeight={600}>
              {s.label}
            </text>
          </g>
        );
      })}
      <text x={(box.left + box.right) / 2} y={H - 8} textAnchor="middle">
        {x.label}
      </text>
      <text x={14} y={middle} textAnchor="middle" transform={`rotate(-90 14 ${middle})`}>
        {y.label}
      </text>
    </>
  );
}

function Pedigree({ figure }: { figure: Extract<TrackFigure, { kind: "pedigree" }> }) {
  const rows = Math.max(...figure.people.map((p) => p.row));
  const gap = rows > 2 ? 92 : 120;
  const at = (id: string) => {
    const person = figure.people.find((p) => p.id === id)!;
    return { x: 40 + person.x * 60, y: 34 + (person.row - 1) * gap };
  };
  return (
    <>
      {figure.couples.map(({ parents, children }) => {
        const [a, b] = parents.map(at) as [{ x: number; y: number }, { x: number; y: number }];
        const mid = (a.x + b.x) / 2;
        const kids = children.map(at);
        const bar = kids[0]!.y - 34;
        const xs = [mid, ...kids.map((k) => k.x)];
        return (
          <path
            key={parents.join()}
            fill="none"
            d={`M${a.x},${a.y}H${b.x}M${mid},${a.y}V${bar}M${Math.min(...xs)},${bar}H${Math.max(...xs)}${kids.map((k) => `M${k.x},${bar}V${k.y}`).join("")}`}
          />
        );
      })}
      {figure.people.map((p) => {
        const { x, y } = at(p.id);
        const shape = {
          fill: p.affected ? "currentColor" : "var(--paper)",
          strokeWidth: 2,
        };
        return (
          <g key={p.id}>
            {p.sex === "M" ? (
              <rect x={x - 14} y={y - 14} width={28} height={28} {...shape} />
            ) : (
              <circle cx={x} cy={y} r={15} {...shape} />
            )}
            <text x={x} y={y + 31} textAnchor="middle">
              {p.id}
            </text>
          </g>
        );
      })}
    </>
  );
}

function Tree({ figure }: { figure: Extract<TrackFigure, { kind: "tree" }> }) {
  const n = figure.groups.length;
  const row = (H - 12) / n;
  const yOf = (i: number) => 18 + i * row;
  const right = 330;
  const node = (i: number) => 24 + (i * (right - 70)) / (n - 1);
  // The rest of the tree leaves each split at the height where the next split is centred.
  const stem = (i: number): number => (i >= n - 1 ? yOf(n - 1) : (yOf(i) + stem(i + 1)) / 2);
  return (
    <>
      <path d={`M6,${stem(0)}H${node(0)}`} fill="none" strokeWidth={2} />
      {figure.groups.slice(0, -1).map((group, i) => {
        const end = i === n - 2 ? right : node(i + 1);
        return (
          <g key={group}>
            <path
              d={`M${node(i)},${yOf(i)}V${stem(i + 1)}M${node(i)},${yOf(i)}H${right}M${node(i)},${stem(i + 1)}H${end}`}
              fill="none"
              strokeWidth={2}
            />
            {figure.traits[i] && (
              <g>
                <circle cx={(node(i) + end) / 2} cy={stem(i + 1)} r={5} fill="currentColor" />
                <text x={(node(i) + end) / 2} y={stem(i + 1) + 19} textAnchor="middle">
                  {i + 1}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {figure.groups.map((group, i) => (
        <text key={group} x={right + 8} y={yOf(i) + 4} fontWeight={600}>
          {group}
        </text>
      ))}
    </>
  );
}

export function TrackFigureView({ figure }: { figure: TrackFigure }) {
  const rows = figure.kind === "pedigree" ? Math.max(...figure.people.map((p) => p.row)) : 0;
  const height = rows ? 34 + (rows - 1) * (rows > 2 ? 92 : 120) + 40 : H;
  return (
    <figure className="mt-4">
      <figcaption className="mb-2 text-xs font-semibold text-muted-foreground">
        {figure.caption}
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${height}`}
        role="img"
        aria-label={describeFigure(figure)}
        className="w-full max-w-[520px] text-ink"
        stroke="currentColor"
      >
        <g className="[&_text]:fill-current [&_text]:stroke-none" fontSize={13}>
          {figure.kind === "lines" && <Lines figure={figure} />}
          {figure.kind === "pedigree" && <Pedigree figure={figure} />}
          {figure.kind === "tree" && <Tree figure={figure} />}
        </g>
      </svg>
      {figure.kind === "pedigree" && (
        <p className="mt-2 text-xs text-muted-foreground">
          Square: male. Circle: female. Filled: has the condition.
        </p>
      )}
      {figure.kind === "tree" && (
        <p className="mt-2 text-xs text-muted-foreground">
          {figure.traits.map((trait, i) => `${i + 1}: ${trait}`).join(" · ")}
        </p>
      )}
    </figure>
  );
}
