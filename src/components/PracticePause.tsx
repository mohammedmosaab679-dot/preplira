import { Pause, Play } from "lucide-react";

/** Stops the clock in a practice set. Competitions and shared challenges do not offer it. */
export function PauseButton({
  onClick,
  className = "",
}: {
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border border-current px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-80 ${className}`}
    >
      <Pause size={13} aria-hidden="true" /> Pause
    </button>
  );
}

/** Shown in place of the question while the clock is stopped. */
export function PausedNotice({ onResume }: { onResume: () => void }) {
  return (
    <div className="grid justify-items-center gap-3 px-5 py-14 text-center text-ink" role="status">
      <h2 className="font-display text-3xl font-semibold">Paused</h2>
      <p className="max-w-[44ch] text-sm leading-6 text-muted-foreground">
        The timer is stopped and your answers are kept on this page. The question is hidden until
        you continue.
      </p>
      <button
        type="button"
        autoFocus
        onClick={onResume}
        className="mt-2 inline-flex items-center gap-2 rounded-full bg-tomato px-6 py-3 text-sm font-semibold text-tomato-ink transition-opacity hover:opacity-90"
      >
        <Play size={15} aria-hidden="true" /> Continue
      </button>
    </div>
  );
}
