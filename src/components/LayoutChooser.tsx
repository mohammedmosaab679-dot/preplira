import { createPortal } from "react-dom";
import { setMenuLayout, useMenuLayout } from "@/lib/menu-layout";
import { BrandMark } from "./BrandMark";

const OPTIONS = [
  { layout: "top", title: "Top bar", text: "Menus across the top. More room for the page." },
  { layout: "side", title: "Sidebar", text: "Every page listed down the left side." },
] as const;

/** A small picture of the site with the menu where this option puts it. */
function Preview({ side }: { side: boolean }) {
  return (
    <span aria-hidden="true" className={`prep-preview ${side ? "is-side" : ""}`}>
      <span className="prep-preview-menu">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="prep-preview-page">
        <b />
        <em />
        <em />
        <em />
      </span>
    </span>
  );
}

/** Asked once on entering, on wide screens: phones keep their own menu. */
export function LayoutChooser() {
  const { ask } = useMenuLayout();
  if (!ask) return null;
  return createPortal(
    <div role="dialog" aria-label="Choose your layout" className="prep-chooser">
      <BrandMark className="size-16" />
      <h2 className="font-display text-4xl font-semibold">How do you want your menu?</h2>
      <p className="text-sm text-muted-foreground">
        New: Preplira now has a sidebar too. Pick the one you like. You can switch any time with the
        button next to dark mode.
      </p>
      <div className="mt-4 flex w-full max-w-3xl gap-6">
        {OPTIONS.map((option) => (
          <button
            key={option.layout}
            type="button"
            onClick={() => setMenuLayout(option.layout)}
            className="prep-choice"
          >
            <Preview side={option.layout === "side"} />
            <strong className="font-display text-xl">{option.title}</strong>
            <span className="text-xs text-muted-foreground">{option.text}</span>
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}
