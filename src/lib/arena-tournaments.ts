export const TOURNAMENT_PREFIX = "TOUR-";
const JOIN_WINDOW = 20 * 60 * 1000;
const cairoHour = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  hourCycle: "h23",
});

export function arenaTournaments(now: number) {
  const slots: { startsAt: number; opensAt: number; code: string }[] = [];
  const hour = 60 * 60 * 1000;
  const first = Math.floor(now / hour) * hour + hour;
  for (let start = first; slots.length < 3; start += hour) {
    const hourInCairo = Number(cairoHour.format(start));
    if (hourInCairo === 18 || hourInCairo === 21)
      slots.push({
        startsAt: start,
        opensAt: start - JOIN_WINDOW,
        code: TOURNAMENT_PREFIX + start,
      });
  }
  return slots;
}
