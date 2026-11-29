import { CONFIDENCE, type Confidence } from "@/lib/confidence";

export function ConfidenceCheck({
  value,
  onSelect,
  disabled,
}: {
  value: Confidence | undefined;
  onSelect: (value: Confidence | undefined) => void;
  disabled?: boolean;
}) {
  return (
    <fieldset disabled={disabled} className="min-w-0">
      <legend className="mb-2 text-xs font-semibold text-muted-foreground">Confidence check</legend>
      <div className="flex flex-wrap gap-2">
        {(Object.entries(CONFIDENCE) as [Confidence, string][]).map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={value === key}
            onClick={() => onSelect(value === key ? undefined : key)}
            className={
              "rounded-full border px-3 py-1.5 text-xs font-semibold " +
              (value === key ? "border-ink bg-ink text-paper" : "border-line text-ink")
            }
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
