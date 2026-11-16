import { useEffect, useRef, useState } from "react";
import { loadDesmos, type Graph } from "@/lib/desmos";
import { ExternalLink, RotateCcw } from "lucide-react";
export function DesmosGraph({
  expressions = [],
  storageKey,
  className = "",
  compact = false,
}: {
  expressions?: string[];
  storageKey?: string | undefined;
  className?: string;
  compact?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null),
    graph = useRef<Graph | null>(null);
  const [error, setError] = useState(""),
    [ready, setReady] = useState(false),
    [retry, setRetry] = useState(0);
  const initial = JSON.stringify(expressions);
  useEffect(() => {
    let alive = true;
    let observer: ResizeObserver | undefined;
    setError("");
    setReady(false);
    void loadDesmos()
      .then((api) => {
        if (!alive || !host.current) return;
        const calc = api.GraphingCalculator(host.current, {
          autosize: true,
          degreeMode: true,
          clearIntoDegreeMode: true,
          restrictedFunctions: true,
          forceEnableGeometryFunctions: true,
          distributions: false,
          calculus: false,
          images: false,
          folders: false,
          notes: false,
          links: false,
          showReducedMotionCover: true,
          accentColor: "#bd4924",
        });
        graph.current = calc;
        if (typeof ResizeObserver !== "undefined") {
          observer = new ResizeObserver(() => {
            if (alive) calc.resize();
          });
          observer.observe(host.current);
        }
        let restored = false;
        if (storageKey)
          try {
            const state = localStorage.getItem(storageKey);
            if (state) {
              calc.setState(JSON.parse(state));
              restored = true;
            }
          } catch {
            /* Keep graphing available without browser storage. */
          }
        if (!restored)
          JSON.parse(initial).forEach((latex: string, i: number) =>
            calc.setExpression({ id: `line-${i}`, latex }),
          );
        if (storageKey)
          calc.observeEvent("change", () => {
            try {
              localStorage.setItem(storageKey, JSON.stringify(calc.getState()));
            } catch {
              /* Keep graphing available without browser storage. */
            }
          });
        setReady(true);
      })
      .catch((e) => {
        if (alive) setError(e.message);
      });
    return () => {
      alive = false;
      observer?.disconnect();
      graph.current?.destroy();
      graph.current = null;
    };
  }, [initial, storageKey, retry]);
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line bg-white ${className}`}
    >
      <div
        ref={host}
        className={`h-full w-full ${compact ? "min-h-[280px]" : "min-h-[440px]"}`}
        aria-label="Desmos graphing calculator"
      />
      {!ready && !error && (
        <div role="status" className="absolute inset-0 grid place-items-center bg-paper">
          <div className="text-center">
            <div className="mx-auto mb-4 size-7 animate-spin rounded-full border-2 border-line border-t-tomato" />
            <p className="text-sm">Loading Desmos…</p>
          </div>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 grid place-items-center bg-paper p-8">
          <div className="max-w-sm text-center">
            <p role="alert" className="text-sm leading-6">
              {error}
            </p>
            <div className="mt-5 flex justify-center gap-4">
              <button onClick={() => setRetry((n) => n + 1)} className="lab-button">
                <RotateCcw size={14} />
                Retry
              </button>
              <a
                href="https://www.desmos.com/testing/cb-digital-sat/graphing"
                target="_blank"
                rel="noreferrer"
                className="lab-button-secondary"
              >
                <ExternalLink size={14} />
                Open calculator
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
