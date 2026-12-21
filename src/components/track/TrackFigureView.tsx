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
      {x.min < 0 && x.max > 0 && <path d={`M${px(0)},${box.top}V${box.bottom}`} />}
      {y.min < 0 && y.max > 0 && <path d={`M${box.left},${py(0)}H${box.right}`} />}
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
            {figure.dots &&
              points.map(([a, b]) => (
                <circle key={`${a},${b}`} cx={a} cy={b} r={3.6} fill="currentColor" />
              ))}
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

function Shapes({ figure }: { figure: Extract<TrackFigure, { kind: "shapes" }> }) {
  const circles = figure.circles ?? [];
  const named = Object.entries(figure.points);
  const xs = named.map(([, p]) => p[0]);
  const ys = named.map(([, p]) => p[1]);
  for (const [center, r] of circles) {
    const [x, y] = figure.points[center]!;
    xs.push(x - r, x + r);
    ys.push(y - r, y + r);
  }
  const [left, right, low, high] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...ys),
    Math.max(...ys),
  ];
  const scale = Math.min((W - 110) / (right - left || 1), (H - 70) / (high - low || 1));
  const at = ([x, y]: [number, number]): [number, number] => [
    W / 2 + (x - (left + right) / 2) * scale,
    H / 2 - (y - (low + high) / 2) * scale,
  ];
  const point = (name: string) => at(figure.points[name]!);
  const middle = at([
    named.reduce((sum, [, p]) => sum + p[0], 0) / named.length,
    named.reduce((sum, [, p]) => sum + p[1], 0) / named.length,
  ]);
  return (
    <>
      {circles.map(([center, r]) => {
        const [cx, cy] = point(center);
        return (
          <g key={`${center}${r}`}>
            <circle cx={cx} cy={cy} r={r * scale} fill="none" />
            <circle cx={cx} cy={cy} r={2.5} fill="currentColor" />
          </g>
        );
      })}
      {figure.lines.map((line) => {
        const [a, b] = line.split(/[-~]/).map((name) => point(name)) as [number, number][];
        return (
          <path
            key={line}
            d={`M${a!.join()}L${b!.join()}`}
            strokeDasharray={line.includes("~") ? "6 5" : undefined}
          />
        );
      })}
      {(figure.right ?? []).map((name) => {
        const [a, corner, b] = name.split(" ").map((p) => point(p)) as [number, number][];
        const step = (to: [number, number]) => {
          const [dx, dy] = [to[0] - corner![0], to[1] - corner![1]];
          const size = Math.hypot(dx, dy);
          return [(dx / size) * 13, (dy / size) * 13] as const;
        };
        const [u, v] = [step(a!), step(b!)];
        const [x, y] = corner!;
        return (
          <path
            key={name}
            fill="none"
            d={`M${x + u[0]},${y + u[1]}L${x + u[0] + v[0]},${y + u[1] + v[1]}L${x + v[0]},${y + v[1]}`}
          />
        );
      })}
      {named
        .filter(([name]) => !name.startsWith("_"))
        .map(([name, p]) => {
          const [x, y] = at(p);
          const [dx, dy] = [x - middle[0], y - middle[1]];
          const size = Math.hypot(dx, dy);
          const [ux, uy] = size < 1 ? [0.7, 0.7] : [dx / size, dy / size];
          return (
            <text key={name} x={x + ux * 17} y={y + uy * 17 + 5} textAnchor="middle" fontSize={15}>
              {name}
            </text>
          );
        })}
      {(figure.labels ?? []).map(([x, y, label]) => {
        const [a, b] = at([x, y]);
        return (
          <text
            key={`${x},${y},${label}`}
            x={a}
            y={b + 5}
            textAnchor="middle"
            fontSize={15}
            fontWeight={600}
          >
            {label}
          </text>
        );
      })}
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
      <figcaption
        className={
          // A plain "Figure" repeats the title above it, so only screen readers get it.
          /^(Figure|Graph)$/.test(figure.caption)
            ? "sr-only"
            : "mb-2 text-xs font-semibold text-muted-foreground"
        }
      >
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
          {figure.kind === "shapes" && <Shapes figure={figure} />}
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
