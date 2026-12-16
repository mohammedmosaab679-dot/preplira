import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Coffee, MonitorX } from "lucide-react";

/** Shown when a test card is pressed: take the test with Test day mode on or off. */
export function TestDayChoice({
  title,
  onChoose,
  onCancel,
}: {
  title: string;
  onChoose: (testDay: boolean) => void;
  onCancel: () => void;
}) {
  useEffect(() => {
    const key = (event: KeyboardEvent) => event.key === "Escape" && onCancel();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onCancel]);
  return createPortal(
    <div className="test-day-choice" role="dialog" aria-modal="true" aria-labelledby="tdc-title">
      <div className="test-day-choice-card">
        <p className="text-sm text-muted-foreground">{title}</p>
        <h2 id="tdc-title" className="mt-1 font-display text-3xl font-semibold">
          How do you want to take it?
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button type="button" className="test-day-option" onClick={() => onChoose(true)}>
            <MonitorX size={22} aria-hidden="true" />
            <strong>Test day on</strong>
            <span>
              Like the real SAT. The exam goes fullscreen, right-click is off, and every time you
              leave the tab is counted.
            </span>
          </button>
          <button type="button" className="test-day-option" onClick={() => onChoose(false)}>
            <Coffee size={22} aria-hidden="true" />
            <strong>Test day off</strong>
            <span>
              Regular practice with the same timing. You can turn Test day on any time from the
              exam&apos;s top bar.
            </span>
          </button>
        </div>
        <button type="button" className="mt-4 text-sm underline" onClick={onCancel}>
          Not now
        </button>
      </div>
    </div>,
    document.body,
  );
}
