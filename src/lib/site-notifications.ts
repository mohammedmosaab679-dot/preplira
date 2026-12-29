import {
  arenaTournaments,
  TEAM_FORMAT,
  TOURNAMENT_DURATION_MS,
  tournamentPrizeMultiplier,
} from "./arena-tournaments";
import { actFormsForSeries } from "./act-meta";
import { WINTER_DISCOUNT, winterActive } from "./winter-update";
import { christmasActive } from "./christmas";
import { NEW_YEAR_DISCOUNT, NEW_YEAR_MIDNIGHT, newYearActive } from "./new-year";

type SiteNotification = {
  id: string;
  title: string;
  body: string;
  kind: "New" | "Event";
  to:
    | "/competitive"
    | "/mock-exam"
    | "/tournaments"
    | "/credit-store"
    | "/practice"
    | "/ai-chat"
    | "/december-outlook"
    | "/learn"
    | "/pro"
    | "/dashboard"
    | "/home"
    | "/act/exams"
    | "/ap/practice"
    | "/act/practice"
    | "/act/bank"
    | "/ap/exams"
    | "/act/ai"
    | "/est"
    | "/settings";
};

/**
 * What students see under the bell: short news about things they can use, newest first. Keep it
 * to a handful of items in plain words; technical change notes belong in commit messages.
 */
const updates: SiteNotification[] = [
  {
    id: "news-est",
    title: "EST is here",
    body: "Full EST I and EST II practice tests in the 2026 format, with practice by topic and a question bank.",
    kind: "New",
    to: "/est",
  },
  {
    id: "news-exam-ai-tools",
    title: "AI help for ACT, AP and EST",
    body: "Chat, question help, mistake drills, study plans and your own PDFs, made for each subject. One monthly allowance covers every exam.",
    kind: "New",
    to: "/act/ai",
  },
  {
    id: "news-settings",
    title: "New Settings page",
    body: "Reduce animation, make text bigger, and choose your theme and menu in one place.",
    kind: "New",
    to: "/settings",
  },
  {
    id: "news-act-100-questions",
    title: "100 new ACT questions",
    body: "New passages, essays and data sets for ACT Reading, English and Biology, in the question bank and ACT Practice.",
    kind: "New",
    to: "/act/bank",
  },
  {
    id: "news-act-bank-difficulty-review",
    title: "Better difficulty labels for ACT",
    body: "We reviewed the Easy, Medium and Hard labels in the ACT question bank and corrected some questions and explanations.",
    kind: "New",
    to: "/act/bank",
  },
  {
    id: "news-act-ap-question-bank",
    title: "Question banks for ACT and AP",
    body: "Browse every ACT question by subject, topic and difficulty. Each AP subject with practice questions has its own bank, sorted by unit.",
    kind: "New",
    to: "/act/bank",
  },
  {
    id: "news-act-practice-section",
    title: "New ACT Practice section",
    body: "Practice ACT 1 or ACT 2 one topic at a time. Choose how many questions, a timer or no timer, and correction on or off.",
    kind: "New",
    to: "/act/practice",
  },
  {
    id: "news-ap-practice-section",
    title: "New AP Practice section",
    body: "Pick a subject, a unit, how many questions, a timer or no timer, and correction on or off. Pausing the timer now keeps the question on screen.",
    kind: "New",
    to: "/ap/practice",
  },
  {
    id: "news-act-figures",
    title: "ACT tests closer to the real exam",
    body: "ACT 1 and ACT 2 now have many more graphs, diagrams and experiments, with more multistep questions. Math 2 has two new full tests.",
    kind: "New",
    to: "/act/exams",
  },
  {
    id: "news-act2-subjects",
    title: "Math 1, Biology and Chemistry in ACT 2",
    body: "Four full timed tests in each subject with no repeated questions, plus study notes for every ACT 2 subject. ACT and AP now have a short tour too.",
    kind: "New",
    to: "/act/exams",
  },
  {
    id: "news-ap-26-subjects",
    title: "26 AP practice subjects",
    body: "Explore 500 timed practice exams per AP subject, with multiple-choice and free-response questions, scoring guidelines and estimated AP scores.",
    kind: "New",
    to: "/ap/exams",
  },
  {
    id: "news-sat-pdf-export",
    title: "Save SAT practice tests as PDFs",
    body: "Open the Exams library and select Print / Save PDF on a free practice test. Print it or save a PDF on your device.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-act-distinct-forms",
    title: "ACT 1 and Math 2 practice",
    body: `ACT 1 has ${actFormsForSeries(1) + actFormsForSeries(2)} full-length tests across two sets. ACT 2 Math 2 has timed advanced algebra and precalculus practice. Pro members can use the AI tutor in review.`,
    kind: "New",
    to: "/act/exams",
  },
  {
    id: "news-exams-v27",
    title: "Harder full exams",
    body: "Full practice exams now include new Reading and Writing passages, table questions and Math questions written to match the hardest real SAT questions. Scoring and timing are unchanged.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-menu-choice",
    title: "Top bar or sidebar: your choice",
    body: "Preplira now has a sidebar too. Pick the menu you like, and switch any time with the button next to dark mode. The Exams page is simpler, with your score estimate at the top.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-test-day-mode",
    title: "Test day mode",
    body: "In any exam, turn on Test day mode to practise like the real thing: the exam needs fullscreen, right-click is off, and leaving the tab is counted. It is optional.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-exams-v26",
    title: "Fresh questions in full exams",
    body: "Full practice exams now include new Reading and Writing passages and new Math questions, so repeats are rarer. Scoring and timing are unchanged.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-new-colors",
    title: "New colours for Preplira",
    body: "The whole site has a fresh look: navy and gold in light mode, deep blue in dark mode, with a matching logo. Everything works the same.",
    kind: "New",
    to: "/home",
  },
  {
    id: "news-pencil-logo",
    title: "A new look for Preplira",
    body: "Preplira has a new logo: a P that ends in a pencil tip. Practice, exams and your progress are unchanged.",
    kind: "New",
    to: "/home",
  },
  {
    id: "news-time-summary",
    title: "How you used your time",
    body: "After each exam you now get a short note on your pace: your slowest question, any rush or blanks at the end of a module, and one tip for next time.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-easier-to-find",
    title: "Easier to find your way",
    body: "Home, Log in and Sign up are now at the top of every page, and Home shows where everything is. The Progress side menu is grouped so it is quicker to scan. In exams, select text and press Annotate to highlight it and add a note.",
    kind: "New",
    to: "/home",
  },
  {
    id: "news-review-fixes",
    title: "Clearer practice and progress",
    body: "Fixed broken practice sentences, stronger answer choices in practice and exams, fuller grammar explanations, one main button on each page, your score estimate on Progress, and easier reading on phones and in both themes.",
    kind: "New",
    to: "/dashboard",
  },
  {
    id: "news-simpler-menu",
    title: "A simpler site",
    body: "One short menu: Practice, Exams, Learn, Progress and More. The side menu is gone, so there is less to scroll past.",
    kind: "New",
    to: "/practice",
  },
  {
    id: "news-extreme-module-two",
    title: "Extreme Module 2 for 750+",
    body: 'Pro now has a harder Module 2 for students aiming above 750, next to the 650+ one. The 650+ one also repeats fewer "k is a constant" questions.',
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-streak-rewards",
    title: "Streak rewards",
    body: "Long streaks now earn money off your first month of Pro, and Pro members can miss a day twice a month without losing their streak.",
    kind: "New",
    to: "/dashboard",
  },
  {
    id: "news-streak-reminders",
    title: "Streak reminders",
    body: "Turn them on from your dashboard to get a nudge in the evening before your streak ends.",
    kind: "New",
    to: "/dashboard",
  },
  {
    id: "news-clearer-graphs",
    title: "Clearer graphs in practice tests",
    body: "We fixed bar charts that cut off their labels and a triangle diagram with a crossed-out number.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-v23-math-wording",
    title: "Math questions read like the real SAT",
    body: "Function questions such as g(f(x)) and sine and cosine questions are now laid out the way the SAT writes them.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-exam-center",
    title: "A simpler menu: Prep, Exam Center, AI Tools",
    body: "Every practice test and exam tool, Pro ones included, now lives in the Exam Center. The AI tools have their own menu.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-hard-module-two",
    title: "Hard Module 2 simulator",
    body: "Aiming for 700+? Practise only the harder second module, timed, in English or Math. Pro.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-score-boost",
    title: "Score Boost",
    body: "Set a target score and test date on your dashboard to see your gap and the three skills to fix first. Pro.",
    kind: "New",
    to: "/dashboard",
  },
  {
    id: "news-v21-math-variety",
    title: "Less repetition in Math",
    body: "Each practice test now uses a Math idea once, so Module 2 no longer repeats a question type from Module 1.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-pdf-free-mode",
    title: "Free mode for your PDFs",
    body: "Practise your own PDF as a question bank with Easy, Medium and Hard labels, timed or untimed, with an AI tutor. Pro.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-untimed-tests",
    title: "Untimed practice tests",
    body: "Choose Untimed before you start a practice test to work without the clock.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-50-free-adaptive",
    title: "25 adaptive tests are free",
    body: "Take full-length tests that adapt like the real SAT. Adaptive Tests 1–25 are free with a free account.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-free-ai-chatbot",
    title: "The AI tutor is free",
    body: "Ask the AI chatbot about any SAT question or strategy. Free accounts get a monthly allowance.",
    kind: "New",
    to: "/ai-chat",
  },
  {
    id: "news-december-forecast",
    title: "December 2026 practice test",
    body: "A free full-length test built from patterns in recent SATs, with what to expect on test day.",
    kind: "New",
    to: "/december-outlook",
  },
  {
    id: "news-one-click-test",
    title: "Start a test in one click",
    body: "The Exam Center now picks a free test with questions you haven't seen yet.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-harder-realistic-exams",
    title: "Practice tests closer to the real SAT",
    body: "Longer, harder Reading passages and more multi-step Math, at real SAT difficulty.",
    kind: "New",
    to: "/mock-exam",
  },
  {
    id: "news-question-bank-6000",
    title: "6,000+ questions in each subject",
    body: "Filter the question bank by skill and difficulty and build your own drill.",
    kind: "New",
    to: "/practice",
  },
  {
    id: "news-tournaments",
    title: "Daily tournaments",
    body: "Race other students in timed Question Rain rounds and win credits.",
    kind: "New",
    to: "/tournaments",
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
  const winter: SiteNotification[] = winterActive(now)
    ? [
        {
          id: "event-winter-update-2026",
          kind: "Event",
          title: "Winter update",
          body: `${WINTER_DISCOUNT}% off every Pro plan, a winter look in Competitive and a limited Winter crate with better odds. Until 26 December.`,
          to: "/credit-store",
        },
        {
          id: "news-winter-top-bar",
          kind: "New",
          title: "A festive top bar in Competitive",
          body: "Lights, garland and little hanging trees. In light mode, snow, snowmen and reindeer too.",
          to: "/competitive",
        },
      ]
    : [];
  const christmas: SiteNotification[] = christmasActive(now)
    ? [
        {
          id: "event-christmas-2026",
          kind: "Event",
          title: "Christmas in the Credit Store",
          body: "A Christmas wheel with bigger prizes, a Christmas crate with the best odds (your first one is free) and a daily Christmas question. Until 26 December.",
          to: "/credit-store",
        },
      ]
    : [];
  const newYear: SiteNotification[] = newYearActive(now)
    ? [
        {
          id: "event-new-year-update-2027",
          kind: "Event",
          title: now < NEW_YEAR_MIDNIGHT ? "New Year update" : "Happy New Year!",
          body: `${NEW_YEAR_DISCOUNT}% off every Pro plan, a midnight-and-gold look in Competitive with a countdown to 2027, and a limited New Year crate. Until 1 January.`,
          to: "/competitive",
        },
      ]
    : [];
  return [...newYear, ...christmas, ...winter, ...events, ...updates];
}
