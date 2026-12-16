import { useEffect, useLayoutEffect, useState, type CSSProperties } from "react";

/** Runs before paint in the browser, so a Competitive page never flashes its everyday colours. */
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;
import { winterActive, winterThemed } from "@/lib/winter-update";

const FLAKES = Array.from({ length: 26 }, (_, i) => ({
  lane: (i * 37 + 11) % 100,
  size: 8 + ((i * 7) % 11),
  time: 11 + ((i * 5) % 13),
  delay: (i * 3.7) % 19,
  sway: 12 + ((i * 11) % 30),
  book: i % 4 === 1,
}));

function Book() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <path
        d="M12 6c-2.2-1.6-5-2-8-1.6v13.2c3-.4 5.8 0 8 1.6 2.2-1.6 5-2 8-1.6V4.4c-3-.4-5.8 0-8 1.6Z"
        fill="currentColor"
        opacity=".85"
      />
      <path d="M12 6v13.2" stroke="var(--winter-snow-bg, #fff)" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * Snowflakes and little open books drifting down behind the Competitive pages during the Winter
 * update. It also sets the `winter` class that swaps the Competitive colours, and `winter-season` for the Competitive menus on every page. Off for reduced motion
 * (the colours stay), and hidden inside the exam workspace.
 */
export function WinterSnow({ competitive }: { competitive: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  const season = winterActive(now ?? (typeof window === "undefined" ? 0 : Date.now()));
  const on = season && winterThemed(competitive);
  useBeforePaint(() => {
    document.documentElement.classList.toggle("winter", on);
    return () => document.documentElement.classList.remove("winter");
  }, [on]);
  // The Competitive menus wear winter colours on every page; the rest of Prep keeps its look.
  useBeforePaint(() => {
    document.documentElement.classList.toggle("winter-season", season);
    return () => document.documentElement.classList.remove("winter-season");
  }, [season]);
  if (!on || now === null) return null;
  return (
    <div className="winter-snow" aria-hidden="true">
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className={flake.book ? "winter-snow__book" : "winter-snow__flake"}
          style={
            {
              "--lane": `${flake.lane}%`,
              "--size": `${flake.book ? flake.size + 6 : flake.size}px`,
              "--fall-time": `${flake.time}s`,
              "--fall-delay": `-${flake.delay}s`,
              "--sway": `${flake.sway}px`,
            } as CSSProperties
          }
        >
          {flake.book ? <Book /> : "❄"}
        </span>
      ))}
    </div>
  );
}
