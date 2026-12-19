import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import type { MouseEvent } from "react";
import { TRACK_INFO, otherTracks, trackFromPath, type Track } from "@/lib/track";

/** How long one switch plays: the page fade and the bar sweep both end inside it. */
const SWITCH_MS = 900;
let switchTimer: number | undefined;
let queued: string | undefined;

/** The colour wipe starts where the student clicked. */
function rememberOrigin(event: MouseEvent<HTMLAnchorElement>) {
  const root = document.documentElement;
  const box = event.currentTarget.getBoundingClientRect();
  const x = event.clientX || box.left + box.width / 2;
  const y = event.clientY || box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.style.setProperty("--track-x", `${x}px`);
  root.style.setProperty("--track-y", `${y}px`);
  root.style.setProperty("--track-r", `${Math.ceil(radius)}px`);
  root.classList.add("track-switching");
}

export function TrackSwitchLink({
  track,
  variant = "chip",
  onNavigate,
}: {
  track: Track;
  variant?: "chip" | "row";
  onNavigate?: (() => void) | undefined;
}) {
  const info = TRACK_INFO[track];
  const navigate = useNavigate();
  return (
    <Link
      to={info.home}
      viewTransition
      onClick={(event) => {
        onNavigate?.();
        // A second switch while one is still playing would cut the first short (and the browser
        // reports that as an error), so it waits for the first to finish, then goes to the last pick.
        if (switchTimer !== undefined) {
          event.preventDefault();
          queued = info.home;
          return;
        }
        rememberOrigin(event);
        switchTimer = window.setTimeout(() => {
          switchTimer = undefined;
          document.documentElement.classList.remove("track-switching");
          const next = queued;
          queued = undefined;
          if (next && next !== window.location.pathname) {
            document.documentElement.classList.add("track-switching");
            switchTimer = window.setTimeout(() => {
              switchTimer = undefined;
              document.documentElement.classList.remove("track-switching");
            }, SWITCH_MS);
            void navigate({ to: next, viewTransition: true });
          }
        }, SWITCH_MS);
      }}
      data-track-target={track}
      className={variant === "chip" ? "lab-primary-link" : "lab-mobile-destination"}
      aria-label={`Switch to ${info.name}`}
    >
      {variant === "chip" ? info.label : <strong>{info.label}</strong>}
    </Link>
  );
}

/** Shown before More: the two other tests, so a student can move between SAT, ACT and AP. */
export function TrackSwitch({
  variant = "chip",
  onNavigate,
}: {
  variant?: "chip" | "row";
  onNavigate?: (() => void) | undefined;
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const current = trackFromPath(pathname);
  return (
    <>
      {otherTracks(current).map((track) => (
        <TrackSwitchLink key={track} track={track} variant={variant} onNavigate={onNavigate} />
      ))}
    </>
  );
}
