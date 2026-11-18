export const TOURNAMENT_PREFIX = "TOUR-";
const JOIN_WINDOW = 20 * 60 * 1000;
export type TeamSize = 2 | 3 | 4;
const teamSchedule: Record<number, TeamSize> = { 3: 2, 6: 3, 9: 4, 12: 2, 15: 3, 18: 4, 21: 2 };
export const TEAM_FORMAT = { 2: "Duo", 3: "Trio", 4: "Squad" } as const;
export const MIN_TOURNAMENT_TEAMS = 8;
export const TOURNAMENT_PRIZES = [100, 75, 50, 40, 25, 15, 10, 5] as const;
const cairoHour = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  hourCycle: "h23",
});
const cairoWeekday = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  weekday: "short",
});

export function tournamentPrizeMultiplier(startsAt: number) {
  const day = cairoWeekday.format(startsAt);
  return day === "Fri" || day === "Sat" ? 2 : 1;
}

export function arenaTournaments(now: number) {
  const slots: { startsAt: number; opensAt: number; code: string; teamSize: TeamSize }[] = [];
  const hour = 60 * 60 * 1000;
  const first = Math.floor(now / hour) * hour + hour;
  for (let start = first; slots.length < 7; start += hour) {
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
