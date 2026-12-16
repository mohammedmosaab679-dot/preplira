import { useEffect, useState } from "react";
import { TOUR_EVENT, welcomeSeen } from "./welcome-tour";

/** "top" bar or "side" menu, chosen by each person and remembered on this device. */
export type MenuLayout = "top" | "side";
const KEY = "preplira:menu";
const EVENT = "preplira:menu-change";

export function setMenuLayout(layout: MenuLayout) {
  document.documentElement.classList.toggle("side-menu", layout === "side");
  try {
    localStorage.setItem(KEY, layout);
  } catch {
    /* The choice still applies for this visit. */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** The current layout, and whether this person still has to choose one. */
export function useMenuLayout() {
  const [state, setState] = useState<{ layout: MenuLayout; ask: boolean }>({
    layout: "top",
    ask: false,
  });
  useEffect(() => {
    const read = () => {
      let ask = false;
      try {
        // The menu question comes after the welcome tour.
        ask = welcomeSeen() && localStorage.getItem(KEY) === null;
      } catch {
        /* Nothing can be remembered, so do not ask on every page. */
      }
      const side = document.documentElement.classList.contains("side-menu");
      setState({ layout: side ? "side" : "top", ask });
    };
    read();
    window.addEventListener(EVENT, read);
    window.addEventListener(TOUR_EVENT, read);
    return () => {
      window.removeEventListener(EVENT, read);
      window.removeEventListener(TOUR_EVENT, read);
    };
  }, []);
  return state;
}
