import { PanelLeft, PanelTop } from "lucide-react";
import { setMenuLayout, useMenuLayout } from "@/lib/menu-layout";

/** Switches between the top bar and the side menu at any time. */
export function SidebarToggle() {
  const { layout } = useMenuLayout();
  const label = layout === "side" ? "Use the top bar" : "Use the side menu";
  return (
    <button
      type="button"
      onClick={() => setMenuLayout(layout === "side" ? "top" : "side")}
      aria-label={label}
      title={label}
      className="hidden size-9 place-items-center rounded-full border border-line hover:bg-butter/15 lg:grid"
    >
      {layout === "side" ? <PanelTop size={16} /> : <PanelLeft size={16} />}
    </button>
  );
}
