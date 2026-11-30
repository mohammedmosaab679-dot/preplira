import {
  arenaTournaments,
  TEAM_FORMAT,
  TOURNAMENT_DURATION_MS,
  tournamentPrizeMultiplier,
} from "./arena-tournaments";

type SiteNotification = {
  id: string;
  title: string;
  body: string;
  kind: "Update" | "Event";
  to:
    | "/competitive"
    | "/rewards"
    | "/mock-exam"
    | "/tournaments"
    | "/credit-store"
    | "/question-bank"
    | "/math";
};

const updates: SiteNotification[] = [
  {
    id: "math-pool-variety-v9",
    title: "Broader Math practice with more reasoning",
    body: "New exam sessions use 36 additional Math families, move routine operations into medium practice, and include 11 typed answers per Math section. The existing rotation and within-test repeat checks stay in place. English content and saved exams retain their versions.",
    kind: "Update",
    to: "/mock-exam",
  },
  {
    id: "exam-graph-reasoning-v6",
    title: "Graph choices and closer reading",
    body: "New free and adaptive sessions draw on 18 additional original English passages and 17 Math families, covering graph choices, mixtures, extraneous roots, median bounds, transformed zeros and geometry. English alternatives test scope, evidence and qualifications. Saved sittings keep their original version.",
    kind: "Update",
    to: "/mock-exam",
  },
  {
    id: "exam-selection-reasoning-v5",
    title: "Better difficulty matching and exam variety",
    body: "New exam sessions preserve difficulty preferences, distinguish inference from evidence tasks, and rotate more English layouts. Added Math families cover domain restrictions, exponential models, unknown frequencies, and multi-step geometry. Both adaptive paths are checked alongside free practice.",
    kind: "Update",
    to: "/mock-exam",
  },
  {
    id: "exam-reasoning-refinement-v4",
    title: "More realistic English and Math practice",
    body: "New free and adaptive exam sessions use revised question selection, closer English answer choices, and more multi-step Math reasoning. Review now checks repeated wording and question structures across exams. Existing saved sessions retain their original version.",
    kind: "Update",
    to: "/mock-exam",
  },
  {
    id: "pro-ai-allowance-30",
    title: "Pro AI allowance doubled",
    body: "Pro now includes 30 shared student AI requests per billing month, up from 15, across the AI tutor, drills, review plans, Mistake Lab and Question Assistant.",
    kind: "Update",
    to: "/math",
  },
  {
    id: "question-assistant-sat-scope",
    title: "Question Assistant focuses on SAT practice",
    body: "Use the Question Assistant for SAT Math, Reading and Writing, and Desmos practice. It now declines programming requests and redirects unrelated tasks to SAT study.",
    kind: "Update",
    to: "/math",
  },
  {
    id: "pro-monthly-price-and-ai-allowance",
    title: "Pro pricing and AI allowance",
    body: "Pro is $9.99 USD per month with 30 shared student AI requests per billing month. Your best crate or lifetime reward can save up to 50%. Checkout opens after payment setup is complete.",
    kind: "Update",
    to: "/mock-exam",
  },
  {
    id: "exam-realism-review-v1",
    title: "Practice exam content review",
    body: "New exam sessions check for repeated questions and answer choices, balance Math topics, and use a more varied English passage mix. Adaptive Module 2 still follows your first-module performance.",
    kind: "Update",
    to: "/mock-exam",
  },
  {
    id: "question-bank-and-pro-shortcuts",
    title: "Question Bank and Pro shortcuts",
    body: "Find Question Bank in Prep and Pro next to Competitive. The custom drill controls now scroll with the question list.",
    kind: "Update",
    to: "/question-bank",
  },
  {
    id: "two-expanded-question-banks",
    title: "6,000+ questions in each subject bank",
    body: "Choose the English or Math bank, then filter by Easy, Medium, or Hard and build a custom drill.",
    kind: "Update",
    to: "/question-bank",
  },
  {
    id: "prep-and-competitive-navigation",
    title: "Find study tools and games faster",
    body: "Open Prep for study tools or Competitive for games, tournaments, and rewards. New accounts get separate Welcome, Prep, and Competitive tours. The Welcome and Competitive tours explain how to unlock a Pro discount.",
    kind: "Update",
    to: "/competitive",
  },
  {
    id: "legendary-pink-crate",
    title: "The pink Legendary crate is here",
    body: "Legendary costs 2,000 credits and offers better odds than Epic. Master costs 3,000 credits and still has the best odds. Pink reveals now say Legendary.",
    kind: "Update",
    to: "/credit-store",
  },
  {
    id: "duplicate-crate-rewards",
    title: "Keep or trade duplicate crate rewards",
    body: "Save duplicate Pro discounts and credit multipliers for later, or trade them for 50–500 credits based on rarity.",
    kind: "Update",
    to: "/credit-store",
  },
  {
    id: "crate-reveal-and-wheel",
    title: "New crate looks and reward effects",
    body: "Each crate tier has its own look, and Legendary rewards glow pink. The Credit Store also has a free daily wheel and shows your credit balance.",
    kind: "Update",
    to: "/credit-store",
  },
  {
    id: "module-two-and-craft-revision",
    title: "Harder Module 2 practice",
    body: "The 200 New Questions exams have tougher reading choices, more varied math, and better fraction grading. Older forms now rotate new Craft and Structure and hard math questions.",
    kind: "Update",
    to: "/mock-exam",
  },
  {
    id: "tournament-arena-and-rank-badges",
    title: "The tournament arena is open",
    body: "Browse the daily schedule, check registration, and see your rank badge.",
    kind: "Update",
    to: "/tournaments",
  },
  {
    id: "question-rain-round-lengths",
    title: "Choose your Question Rain timer",
    body: "Pick a 5–20 minute round for solo play or your group. Friday and Saturday tournaments offer double credit prizes within the daily cap.",
    kind: "Update",
    to: "/competitive",
  },
  {
    id: "lifetime-credit-discount-progress-10000",
    title: "Unlock 50% off Pro",
    body: "Reach 10,000 lifetime credits or find the discount in a Credit Store crate.",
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
  const tournamentDuration = TOURNAMENT_DURATION_MS;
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
        to: "/tournaments",
      },
    ];
  });
  return [...events, ...updates];
}
