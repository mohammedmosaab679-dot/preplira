import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { Trophy } from "lucide-react";
import {
  arenaTournaments,
  MIN_TOURNAMENT_TEAMS,
  TEAM_FORMAT,
  TOURNAMENT_PRIZES,
} from "@/lib/arena-tournaments";
import { CreditToken } from "./CreditToken";
import { joinArenaTournament } from "@/lib/competitive.functions";

const cairoTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  weekday: "short",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export function ArenaTournamentSchedule({
  signedIn,
  canPlay,
  onJoin,
}: {
  signedIn: boolean;
  canPlay: boolean;
  onJoin: (id: string) => void;
}) {
  const [now, setNow] = useState<number | null>(null);
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState("");
  const join = useServerFn(joinArenaTournament);
  useEffect(() => {
    setNow(Date.now());
    const interval = window.setInterval(() => setNow(Date.now()), 15000);
    return () => window.clearInterval(interval);
  }, []);

  async function enter(startsAt: number) {
    setBusy(startsAt);
    setError("");
    try {
      onJoin((await join({ data: { startsAt } })).id);
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "The tournament could not be joined.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <section className="teacher-panel mb-5" aria-label="Scheduled tournaments">
      <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
        <Trophy size={21} /> Preplira tournaments
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Join up to 20 minutes before the start. The match is canceled if fewer than{" "}
        {MIN_TOURNAMENT_TEAMS} full teams join.
      </p>
      {now === null ? (
        <p className="mt-4 text-sm">Seven tournaments daily, from 3 AM to 9 PM Cairo time.</p>
      ) : (
        <ul className="mt-4 grid gap-2">
          {arenaTournaments(now).map((slot) => (
            <li
              key={slot.startsAt}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line px-4 py-3"
            >
              <span className="font-semibold">
                {TEAM_FORMAT[slot.teamSize]} · {cairoTime.format(slot.startsAt)} Cairo
              </span>
              {now < slot.opensAt ? (
                <span className="text-sm text-muted-foreground">
                  Join from {cairoTime.format(slot.opensAt)}
                </span>
              ) : canPlay ? (
                <button
                  disabled={busy !== null}
                  onClick={() => void enter(slot.startsAt)}
                  className="lab-button"
                >
                  {busy === slot.startsAt ? "Joining…" : "Join tournament"}
                </button>
              ) : signedIn ? (
                <span className="text-sm text-muted-foreground">Student accounts</span>
              ) : (
                <Link
                  to="/auth"
                  search={{ returnTo: "/competitive" }}
                  className="lab-button-secondary"
                >
                  Sign in to join
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-semibold">Credit prizes</summary>
        <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {TOURNAMENT_PRIZES.map((prize, index) => (
            <li key={prize} className="flex items-center gap-2">
              <span>#{index + 1}</span>
              <CreditToken className="size-5" /> {prize}
            </li>
          ))}
        </ol>
        <p className="mt-2 text-xs text-muted-foreground">
          Per player on a placing team, within the shared daily credit cap.
        </p>
      </details>
      {error && (
        <p role="alert" className="mt-3 text-sm text-tomato">
          {error}
        </p>
      )}
    </section>
  );
}
