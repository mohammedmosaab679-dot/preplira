import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  CloudLightning,
  Medal,
  Swords,
  Trophy,
  Users,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useAccountRole } from "@/hooks/use-account-role";
import {
  MIN_TOURNAMENT_TEAMS,
  TEAM_FORMAT,
  TOURNAMENT_PRIZES,
  TOURNAMENT_DURATION_MS,
  tournamentCalendar,
  tournamentPhase,
  tournamentPrizeMultiplier,
  type TeamSize,
} from "@/lib/arena-tournaments";
import { getArenaTournaments, joinArenaTournament } from "@/lib/competitive.functions";
import { creditRank, nextCreditRank } from "@/lib/competitive";
import { CreditToken } from "./CreditToken";
import { RankBadge } from "./RankBadge";

const formatTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});
const formatDay = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  weekday: "long",
  day: "numeric",
  month: "short",
});
const phaseLabel = {
  upcoming: "Scheduled",
  open: "Registration open",
  live: "Round time",
  ended: "Ended",
  canceled: "Canceled",
} as const;

function countdown(until: number, now: number) {
  const seconds = Math.max(0, Math.ceil((until - now) / 1000));
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}

export function TournamentCenter({ onOpenRoom }: { onOpenRoom: (id: string) => void }) {
  const { user, loading: authLoading } = useAuth();
  const { role, roleLoading } = useAccountRole(user);
  const load = useServerFn(getArenaTournaments);
  const join = useServerFn(joinArenaTournament);
  const [now, setNow] = useState<number | null>(null);
  const [day, setDay] = useState(0);
  const [team, setTeam] = useState<TeamSize | "all">("all");
  const [selected, select] = useState<number>();
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState("");
  const detailPanel = useRef<HTMLElement>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const { data, isError, refetch } = useQuery({
    queryKey: ["tournament-center", user?.id],
    queryFn: () => load(),
    enabled: Boolean(user),
    refetchInterval: 15000,
    retry: false,
  });
  const schedule = now === null ? [] : tournamentCalendar(now);
  const slots = (schedule[day] ?? []).filter((slot) => team === "all" || slot.teamSize === team);
  const event =
    slots.find((slot) => slot.startsAt === selected) ??
    slots.find((slot) => slot.startsAt + TOURNAMENT_DURATION_MS > (now ?? 0)) ??
    slots.at(-1);
  const details = data?.entries.find((entry) => entry.startsAt === event?.startsAt);
  const phase = event && now !== null ? tournamentPhase(event, now, details) : undefined;
  const multiplier = event ? tournamentPrizeMultiplier(event.startsAt) : 1;
  const teams = details && event ? Math.floor(details.registeredPlayers / event.teamSize) : null;
  const rank = data ? creditRank(data.earned, data.rankUpgrade) : null;
  const next = data ? nextCreditRank(data.earned, data.rankUpgrade) : null;

  async function register(startsAt: number) {
    setJoining(true);
    setError("");
    try {
      const result = await join({ data: { startsAt } });
      void refetch();
      onOpenRoom(result.id);
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "The tournament could not be joined.");
    } finally {
      setJoining(false);
    }
  }

  return (
    <div className="tournament-center">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link to="/competitive" className="inline-flex items-center gap-2 text-sm font-semibold">
          <ArrowLeft size={16} /> Competitive practice
        </Link>
        <Link
          to="/ranks"
          hash="rank-badges"
          className="inline-flex items-center gap-2 text-sm font-semibold"
        >
          <Medal size={17} /> Rank badges <ArrowRight size={14} />
        </Link>
      </div>
      <section className="tournament-banner">
        <div className="relative z-10 max-w-lg">
          <div className="tournament-mode">
            <CloudLightning size={16} /> Question Rain
          </div>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Tournament arena</h1>
          <p className="mt-3 text-sm leading-6 text-white/75">
            Seven daily rounds for duos, trios, and squads. Team scores decide the top eight.
          </p>
        </div>
        {rank && data && (
          <div className="tournament-personal-rank">
            <RankBadge rank={rank} size="large" decorative />
            <div>
              <span className="block text-xs text-white/70">Your rank</span>
              <strong className="block text-lg">{rank.name}</strong>
              <span className="text-xs text-white/70">
                {next
                  ? `${(next.min - data.earned).toLocaleString()} credits to ${next.name}`
                  : "Highest rank"}
              </span>
            </div>
          </div>
        )}
        <Trophy className="tournament-hero-trophy" aria-hidden="true" />
      </section>
      <div className="tournament-dashboard mt-6">
        <section className="tournament-panel" aria-labelledby="tournament-schedule-title">
          <header className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="tournament-schedule-title" className="font-display text-2xl font-semibold">
              Schedule
            </h2>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock3 size={14} /> Cairo time
            </span>
          </header>
          <div className="tournament-day-tabs mt-4" role="group" aria-label="Schedule day">
            {["Today", "Tomorrow"].map((label, index) => (
              <button
                type="button"
                key={label}
                aria-pressed={day === index}
                onClick={() => {
                  setDay(index);
                  select(undefined);
                  setError("");
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="tournament-filters mt-4" role="group" aria-label="Team size">
            {(["all", 2, 3, 4] as const).map((size) => (
              <button
                type="button"
                key={size}
                aria-pressed={team === size}
                onClick={() => {
                  setTeam(size);
                  setError("");
                }}
              >
                {size === "all" ? "All" : TEAM_FORMAT[size]}
              </button>
            ))}
          </div>
          {isError && (
            <p role="status" className="mt-3 text-xs text-muted-foreground">
              Live registrations are temporarily unavailable.{" "}
              <button type="button" className="underline" onClick={() => void refetch()}>
                Retry
              </button>
            </p>
          )}
          {now === null && (
            <p className="mt-5 text-sm text-muted-foreground">Loading the schedule…</p>
          )}
          <ul className="mt-5 grid gap-2">
            {slots.map((slot) => {
              const entry = data?.entries.find((candidate) => candidate.startsAt === slot.startsAt);
              const status = tournamentPhase(slot, now!, entry);
              return (
                <li key={slot.startsAt}>
                  <button
                    type="button"
                    className="tournament-slot"
                    aria-pressed={event?.startsAt === slot.startsAt}
                    onClick={() => {
                      select(slot.startsAt);
                      setError("");
                      if (window.matchMedia("(max-width: 849px)").matches)
                        detailPanel.current?.scrollIntoView({ block: "start" });
                    }}
                  >
                    <span className="tournament-slot-icon">
                      <Users size={18} />
                    </span>
                    <span>
                      <span className="block text-sm font-bold">
                        {TEAM_FORMAT[slot.teamSize]} · {formatTime.format(slot.startsAt)}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {entry?.roomId && status !== "canceled" ? "Registered" : phaseLabel[status]}
                      </span>
                    </span>
                    {tournamentPrizeMultiplier(slot.startsAt) === 2 && (
                      <span className="tournament-bonus">2× credits</span>
                    )}
                    <ArrowRight size={15} className="tournament-slot-arrow" />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
        {event && phase && now !== null && (
          <section
            ref={detailPanel}
            className="tournament-panel scroll-mt-24"
            aria-labelledby="tournament-detail-title"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="tournament-detail-icon">
                <Swords size={22} />
              </div>
              <span className={`tournament-phase tournament-phase--${phase}`}>
                {phaseLabel[phase]}
              </span>
            </div>
            <h2 id="tournament-detail-title" className="mt-4 font-display text-3xl font-semibold">
              {TEAM_FORMAT[event.teamSize]} tournament
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {formatDay.format(event.startsAt)} · {formatTime.format(event.startsAt)} Cairo
            </p>
            {(phase === "upcoming" || phase === "open") && (
              <div className="tournament-countdown">
                <span className="text-xs font-semibold">
                  {phase === "open" ? "Round starts in" : "Registration opens in"}
                </span>
                <strong className="font-mono text-3xl tabular-nums">
                  {countdown(phase === "open" ? event.startsAt : event.opensAt, now)}
                </strong>
              </div>
            )}
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              {event.teamSize} per team · 10-minute round · {MIN_TOURNAMENT_TEAMS} full teams
              required
            </p>
            {teams !== null && (
              <div className="mt-3">
                <div className="flex flex-wrap justify-between gap-1 text-xs font-medium">
                  <span>
                    {teams} full {teams === 1 ? "team" : "teams"}
                  </span>
                  <span>{details?.registeredPlayers} registered</span>
                </div>
                <progress
                  className="tournament-progress mt-2"
                  aria-label="Full teams toward the minimum"
                  max={MIN_TOURNAMENT_TEAMS}
                  value={Math.min(teams, MIN_TOURNAMENT_TEAMS)}
                />
              </div>
            )}
            {phase === "canceled" ? (
              <p className="mt-4 text-sm">Registration closed before eight full teams formed.</p>
            ) : details?.roomId ? (
              <button className="lab-button mt-4" onClick={() => onOpenRoom(details.roomId!)}>
                {phase === "ended"
                  ? "View results"
                  : phase === "live"
                    ? "Rejoin round"
                    : "Open lobby"}{" "}
                <ArrowRight size={16} />
              </button>
            ) : phase === "open" ? (
              authLoading || roleLoading ? (
                <p className="mt-4 text-sm text-muted-foreground">Checking your account…</p>
              ) : role === "student" ? (
                <button
                  className="lab-button mt-4"
                  disabled={joining}
                  onClick={() => void register(event.startsAt)}
                >
                  {joining ? "Registering…" : "Register and enter lobby"} <ArrowRight size={16} />
                </button>
              ) : user ? (
                <p className="mt-4 text-sm">A student account is required to play.</p>
              ) : (
                <Link to="/auth" search={{ returnTo: "/tournaments" }} className="lab-button mt-4">
                  Sign in to register <ArrowRight size={16} />
                </Link>
              )
            ) : (
              phase !== "upcoming" && (
                <p className="mt-4 text-sm text-muted-foreground">Registration closed.</p>
              )
            )}
            {error && (
              <p role="alert" className="mt-3 text-sm text-tomato">
                {error}
              </p>
            )}
            <div className="mt-5 border-t border-line pt-4">
              <h3 className="flex flex-wrap items-center gap-2 font-semibold">
                <Trophy size={17} /> Credit prizes{" "}
                {multiplier === 2 && <span className="tournament-bonus">2× Friday / Saturday</span>}
              </h3>
              <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {TOURNAMENT_PRIZES.map((prize, index) => (
                  <li className="tournament-prize" key={prize}>
                    <span className="text-xs text-muted-foreground">#{index + 1}</span>
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <CreditToken className="size-4" />
                      {prize * multiplier}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                Per player on a placing team, within the 100-credit rolling daily cap.
              </p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
