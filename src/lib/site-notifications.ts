import { arenaTournaments, TEAM_FORMAT, tournamentPrizeMultiplier } from "./arena-tournaments";
import { ARENA_SECONDS } from "./competitive";

type SiteNotification = {
  id: string;
  title: string;
  body: string;
  kind: "Update" | "Event";
  to: "/competitive" | "/rewards" | "/mock-exam";
  hash?: string;
};

const updates: SiteNotification[] = [
  {
    id: "question-rain-round-lengths",
    title: "Choose your Question Rain timer",
    body: "Pick a 5–20 minute round for solo play or your group. Friday and Saturday tournaments offer double credit prizes within the daily cap.",
    kind: "Update",
    to: "/competitive",
  },
  {
    id: "lifetime-credit-discount-progress",
    title: "Track your 20% Pro discount",
    body: "Rewards now shows how close you are to 5,000 lifetime credits.",
    kind: "Update",
    to: "/rewards",
  },
  {
    id: "math-packet-and-fractions",
    title: "Practice exams updated",
    body: "New Math Module 2 questions, stacked fractions, and more variety in numbered tests.",
    kind: "Update",
    to: "/mock-exam",
  },
];

const tournamentTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export function siteNotifications(now: number | null): SiteNotification[] {
  if (now === null) return updates;
  const tournamentDuration = ARENA_SECONDS.rain * 1000;
  const events = arenaTournaments(now - tournamentDuration).flatMap((slot): SiteNotification[] => {
    if (now < slot.opensAt || now >= slot.startsAt + tournamentDuration) return [];
    const live = now >= slot.startsAt;
    const team = TEAM_FORMAT[slot.teamSize];
    const bonus = tournamentPrizeMultiplier(slot.startsAt) === 2 ? " Bonus credit day." : "";
    return [
      {
        id: `${slot.code}:${live ? "start" : "registration"}`,
        kind: "Event",
        title: live ? `${team} tournament start` : `${team} tournament registration is open`,
        body: live
          ? `The scheduled Question Rain round starts now for registered teams if the minimum is met.${bonus}`
          : `Join before ${tournamentTime.format(slot.startsAt)} Cairo time.${bonus}`,
        to: "/competitive",
        hash: "question-rain-tournaments",
      },
    ];
  });
  return [...events, ...updates];
}
