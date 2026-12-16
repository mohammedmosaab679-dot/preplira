import { useEffect, useLayoutEffect, useState, type CSSProperties } from "react";
import { PartyPopper } from "lucide-react";
import { newYearActive, newYearCountdown, NEW_YEAR_DISCOUNT } from "@/lib/new-year";

/** Runs before paint in the browser, so a Competitive page never flashes its everyday colours. */
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

const CONFETTI = Array.from({ length: 30 }, (_, i) => ({
  lane: (i * 41 + 7) % 100,
  size: 5 + ((i * 7) % 6),
  time: 9 + ((i * 5) % 11),
  delay: (i * 3.1) % 17,
  sway: 10 + ((i * 13) % 34),
  shape: i % 3,
}));
const BURSTS = [
  { x: 14, y: 18, delay: 0 },
  { x: 82, y: 12, delay: 1.6 },
  { x: 64, y: 32, delay: 3.1 },
  { x: 30, y: 40, delay: 4.4 },
];

/**
 * Gold confetti and soft fireworks behind the Competitive pages during the New Year update. It also
 * sets the `newyear` class that swaps the Competitive colours, and `newyear-season` for the
 * Competitive menus on every page. Off for reduced motion (the colours stay).
 */
export function NewYearSky({ competitive }: { competitive: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  const season = newYearActive(now ?? (typeof window === "undefined" ? 0 : Date.now()));
  const on = season && competitive;
  useBeforePaint(() => {
    document.documentElement.classList.toggle("newyear", on);
    return () => document.documentElement.classList.remove("newyear");
  }, [on]);
  useBeforePaint(() => {
    document.documentElement.classList.toggle("newyear-season", season);
    return () => document.documentElement.classList.remove("newyear-season");
  }, [season]);
  if (!on || now === null) return null;
  return (
    <div className="newyear-sky" aria-hidden="true">
      {BURSTS.map((burst, i) => (
        <span
          key={`b${i}`}
          className="newyear-sky__burst"
          style={
            {
              "--x": `${burst.x}%`,
              "--y": `${burst.y}%`,
              "--burst-delay": `${burst.delay}s`,
            } as CSSProperties
          }
        />
      ))}
      {CONFETTI.map((bit, i) => (
        <span
          key={i}
          className={`newyear-sky__bit newyear-sky__bit--${bit.shape}`}
          style={
            {
              "--lane": `${bit.lane}%`,
              "--size": `${bit.size}px`,
              "--fall-time": `${bit.time}s`,
              "--fall-delay": `-${bit.delay}s`,
              "--sway": `${bit.sway}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

const two = (n: number) => String(n).padStart(2, "0");

/** The countdown to 1 January on the Competitive page, then "Happy New Year" until the update ends. */
export function NewYearCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  if (now === null || !newYearActive(now)) return null;
  const left = newYearCountdown(now);
  return (
    <section className="newyear-countdown" aria-label="New Year update">
      <PartyPopper size={22} aria-hidden="true" className="newyear-countdown__icon" />
      {left ? (
        <>
          <div>
            <p className="newyear-countdown__kicker">New Year update</p>
            <p className="newyear-countdown__title">Countdown to 2027</p>
          </div>
          <div className="newyear-countdown__clock" role="timer" aria-live="off">
            {[
              [left.days, "days"],
              [left.hours, "hours"],
              [left.minutes, "min"],
              [left.seconds, "sec"],
            ].map(([value, label]) => (
              <span key={label}>
                <strong>{two(Number(value))}</strong>
                {label}
              </span>
            ))}
          </div>
        </>
      ) : (
        <div>
          <p className="newyear-countdown__kicker">Welcome to 2027</p>
          <p className="newyear-countdown__title">Happy New Year!</p>
        </div>
      )}
      <p className="newyear-countdown__note">
        {NEW_YEAR_DISCOUNT}% off Pro and a limited New Year crate until 1 January.
      </p>
    </section>
  );
}
