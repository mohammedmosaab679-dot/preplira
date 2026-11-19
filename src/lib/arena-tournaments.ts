export const TOURNAMENT_PREFIX = "TOUR-";
const JOIN_WINDOW = 20 * 60 * 1000;
export type TeamSize = 2 | 3 | 4;
const teamSchedule: Record<number, TeamSize> = { 3: 2, 6: 3, 9: 4, 12: 2, 15: 3, 18: 4, 21: 2 };
export const TEAM_FORMAT = { 2: "Duo", 3: "Trio", 4: "Squad" } as const;
export const MIN_TOURNAMENT_TEAMS = 8;
export const TOURNAMENT_PRIZES = [100, 75, 50, 40, 25, 15, 10, 5] as const;
export const TOURNAMENT_DURATION_MS = 10 * 60 * 1000;
export type TournamentSlot = {
  startsAt: number;
  opensAt: number;
  code: string;
  teamSize: TeamSize;
};
export type TournamentEntry = {
  startsAt: number;
  countedAt: number;
  registeredPlayers: number;
  roomId: string | null;
  status: string;
};
const cairoHour = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  hourCycle: "h23",
});
const cairoWeekday = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  weekday: "short",
});
const cairoDay = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Cairo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function cairoDateKey(timestamp: number) {
  const local = cairoDay.formatToParts(timestamp);
  return ["year", "month", "day"]
    .map((kind) => local.find(({ type }) => type === kind)?.value)
    .join("-");
}

export function tournamentCalendar(now: number) {
  const today = cairoDateKey(now);
  const tomorrow = new Date(Date.parse(today + "T00:00:00Z") + 86_400_000)
    .toISOString()
    .slice(0, 10);
  const slots = arenaTournaments(now - 25 * 3_600_000, 23);
  return [today, tomorrow].map((date) =>
    slots.filter((slot) => cairoDateKey(slot.startsAt) === date),
  );
}

export function tournamentPhase(slot: TournamentSlot, now: number, entry?: TournamentEntry) {
  if (entry?.status === "cancelled") return "canceled";
  if (entry?.status === "finished") return "ended";
  if (now < slot.opensAt) return "upcoming";
  if (now < slot.startsAt) return "open";
  if (
    entry &&
    entry.countedAt >= slot.startsAt &&
    entry.registeredPlayers < MIN_TOURNAMENT_TEAMS * slot.teamSize
  )
    return "canceled";
  if (now < slot.startsAt + TOURNAMENT_DURATION_MS) return "live";
  return "ended";
}

export function tournamentPrizeMultiplier(startsAt: number) {
  const day = cairoWeekday.format(startsAt);
  return day === "Fri" || day === "Sat" ? 2 : 1;
}

export function arenaTournaments(now: number, count = 7) {
  const slots: TournamentSlot[] = [];
  const hour = 60 * 60 * 1000;
  const first = Math.floor(now / hour) * hour + hour;
  for (let start = first; slots.length < count; start += hour) {
    const teamSize = teamSchedule[Number(cairoHour.format(start))];
    if (teamSize)
      slots.push({
        startsAt: start,
        opensAt: start - JOIN_WINDOW,
        code: `${TOURNAMENT_PREFIX}${start}-${teamSize}`,
        teamSize,
      });
  }
  return slots;
}

export function tournamentTeamSize(code: string): TeamSize | undefined {
  const match = /^TOUR-\d+-([234])$/.exec(code);
  return match ? (Number(match[1]) as TeamSize) : undefined;
}

export function completeTeamPlayerCount(playerCount: number, teamSize: TeamSize) {
  return Math.floor(playerCount / teamSize) * teamSize;
}

export function rankTournamentTeams<T extends { correct: number }>(
  players: T[],
  teamSize: TeamSize,
) {
  const count = completeTeamPlayerCount(players.length, teamSize);
  const teams = Array.from({ length: count / teamSize }, (_, index) => {
    const members = players.slice(index * teamSize, (index + 1) * teamSize);
    return {
      number: index + 1,
      members,
      score: members.reduce((total, member) => total + member.correct, 0),
    };
  });
  return teams.sort((first, second) => second.score - first.score || first.number - second.number);
}
