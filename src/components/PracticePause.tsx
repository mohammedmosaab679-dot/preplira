import { Pause, Play } from "lucide-react";

/**
 * Stops and restarts the clock in a practice set. Only the clock stops: the question stays on
 * screen and can be answered. Exams and competitions do not offer it.
 */
export function PauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center gap-1.5 rounded-full border border-current px-3 py-1.5 font-body text-xs font-semibold normal-case tracking-normal transition-opacity hover:opacity-80"
    >
      <Icon size={13} aria-hidden="true" /> {paused ? "Resume timer" : "Pause timer"}
    </button>
  );
}
