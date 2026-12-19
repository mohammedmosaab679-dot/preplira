import { useEffect, useState } from "react";
import { Check } from "lucide-react";

const KEY = "preplira:ap-units";

function readAll(): Record<string, number[]> {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}") as unknown;
    return raw && typeof raw === "object" && !Array.isArray(raw)
      ? (raw as Record<string, number[]>)
      : {};
  } catch {
    return {};
  }
}

/** Units a student has covered for one AP course, kept on this browser. */
export function UnitChecklist({
  subject,
  units,
  label,
}: {
  subject: string;
  units: string[];
  label: string;
}) {
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => {
    const saved = readAll()[subject];
    setDone(
      Array.isArray(saved)
        ? saved.filter((i) => typeof i === "number" && i >= 0 && i < units.length)
        : [],
    );
  }, [subject, units.length]);

  const toggle = (index: number) => {
    const next = done.includes(index) ? done.filter((i) => i !== index) : [...done, index];
    setDone(next);
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...readAll(), [subject]: next }));
    } catch {
      /* Progress stays for this visit. */
    }
  };

  if (!units.length) return null;
  const pct = Math.round((done.length / units.length) * 100);
  return (
    <div className="track-card track-rise p-6 md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold">{label}</h2>
        <span className="font-mono text-sm text-muted-foreground">
          {done.length}/{units.length} covered
        </span>
      </div>
      <div className="track-progress-bar mt-3" aria-hidden="true">
        <span style={{ width: `${pct}%` }} />
      </div>
      <ol className="mt-5 grid gap-2">
        {units.map((unit, i) => {
          const checked = done.includes(i);
          return (
            <li key={unit}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggle(i)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                  checked ? "border-tomato/50 bg-accent" : "border-line hover:border-tomato/60"
                }`}
              >
                <span
                  className={`grid size-6 flex-none place-items-center rounded-full border font-mono text-[11px] transition-colors ${
                    checked ? "border-tomato bg-tomato text-tomato-ink" : "border-line"
                  }`}
                >
                  {checked ? <Check size={13} aria-hidden="true" /> : i + 1}
                </span>
                <span className={checked ? "text-muted-foreground line-through decoration-1" : ""}>
                  {unit}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
