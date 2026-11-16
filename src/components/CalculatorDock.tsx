import { Calculator, X } from "lucide-react";
import { DesmosGraph } from "@/components/DesmosGraph";

export function CalculatorDock({
  open,
  onClose,
  storageKey,
  id,
  exam = false,
}: {
  open: boolean;
  onClose: () => void;
  storageKey: string;
  id: string;
  exam?: boolean;
}) {
  return (
    <aside
      id={id}
      hidden={!open}
      aria-label="Desmos calculator"
      className={`lab-calculator-dock ${exam ? "is-exam" : ""}`}
    >
      <div className="lab-calculator-heading">
        <span>
          <Calculator size={16} />
          <strong>Desmos</strong>
          <small>Graphing calculator</small>
        </span>
        <button type="button" aria-label="Collapse Desmos calculator" onClick={onClose}>
          <X size={16} />
        </button>
      </div>
      <DesmosGraph storageKey={storageKey} compact className="lab-docked-graph" />
    </aside>
  );
}
