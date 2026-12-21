import type { ReactNode } from "react";

/** One choice in a row of practice options. */
export function PracticePill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
        active
          ? "border-tomato bg-tomato text-tomato-ink"
          : "border-line bg-card hover:border-tomato hover:text-tomato"
      }`}
    >
      {children}
    </button>
  );
}
