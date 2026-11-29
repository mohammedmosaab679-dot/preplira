import { useEffect, useRef, useState } from "react";
import { DESMOS_FRAME_PATH } from "@/lib/desmos";
import type { DesmosSliderSetup } from "@/lib/desmos-slider-practice";
import type { CalculatorTable } from "@/lib/desmos-data-practice";
import { ExternalLink, RotateCcw } from "lucide-react";
export function DesmosGraph({
  expressions = [],
  slider,
  table,
  storageKey,
  className = "",
  compact = false,
}: {
  expressions?: string[];
  slider?:
    Pick<DesmosSliderSetup, "name" | "start" | "min" | "max" | "step" | "bounds"> | undefined;
  table?: CalculatorTable | undefined;
  storageKey?: string | undefined;
  className?: string;
  compact?: boolean;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [mounted, setMounted] = useState(false);
  const [error, setError] = useState(""),
    [ready, setReady] = useState(false),
    [retry, setRetry] = useState(0);
  const initial = JSON.stringify({ expressions, table, slider });
  useEffect(() => {
    setMounted(true);
    setError("");
    setReady(false);
    const timer = window.setTimeout(() => setError("Desmos could not load. Try again."), 45000);
    function onMessage(event: MessageEvent) {
      if (event.origin !== "null" || !frame.current || event.source !== frame.current.contentWindow)
        return;
      const { type, value } = event.data ?? {};
      if (type === "desmos:ready") {
        window.clearTimeout(timer);
        setError("");
        setReady(true);
      } else if (type === "desmos:error") {
        window.clearTimeout(timer);
        setError("Desmos could not load. Try again.");
      } else if (
        type === "desmos:state" &&
        storageKey &&
        typeof value === "string" &&
        value.length <= 2_000_000
      ) {
        try {
          localStorage.setItem(storageKey, value);
        } catch {
          // Graphing remains available when browser storage is disabled.
        }
      }
    }
    window.addEventListener("message", onMessage);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("message", onMessage);
    };
  }, [initial, storageKey, retry]);

  function initializeFrame() {
    let state: string | null = null;
    if (storageKey) {
      try {
        state = localStorage.getItem(storageKey);
      } catch {
        // Start with an empty graph when browser storage is disabled.
      }
    }
    // A sandboxed frame has an opaque origin. Send only graph data to this frame.
    frame.current?.contentWindow?.postMessage(
      {
        type: "desmos:init",
        ...JSON.parse(initial),
        state,
        persist: Boolean(storageKey),
      },
      "*",
    );
  }
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line bg-white ${className}`}
    >
      <div className={`h-full w-full ${compact ? "min-h-[280px]" : "min-h-[440px]"}`}>
        {mounted && (
          <iframe
            key={JSON.stringify([initial, storageKey, retry])}
            ref={frame}
            title="Desmos graphing calculator"
            src={DESMOS_FRAME_PATH}
            sandbox="allow-scripts"
            className={`block h-full w-full border-0 ${compact ? "min-h-[280px]" : "min-h-[440px]"}`}
            onLoad={initializeFrame}
          />
        )}
      </div>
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
