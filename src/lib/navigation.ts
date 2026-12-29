import { getLesson } from "./lessons";
export const PRIMARY_NAV_ITEMS = [
  { label: "Dashboard", to: "/dashboard", description: "Progress, study plan and revision" },
  {
    label: "English",
    to: "/english",
    description: "Reading & Writing lessons, practice, and resources",
  },
  {
    label: "Vocab",
    to: "/vocab",
    description: "Look up words, quiz yourself, and review on a schedule",
  },
  { label: "Math", to: "/math", description: "Math practice, Desmos, and resources" },
  { label: "Practice", to: "/practice", description: "Daily training and custom question sets" },
  {
    label: "Exam Center",
    to: "/mock-exam",
    description: "Every practice test and exam tool in one place",
  },
  {
    label: "Student Hub",
    to: "/student",
    description: "Courses, questions, homework, and announcements",
  },
] as const;

export const AI_NAV_ITEMS = [
  {
    label: "AI Chatbot",
    to: "/ai-chat",
    description: "Ask SAT questions and view your AI usage",
  },
  {
    label: "AI Study Plan",
    to: "/review-plan",
    description: "Build a personalized SAT study schedule",
  },
  {
    label: "AI Mistake Lab",
    to: "/mistake-lab",
    description: "Generate practice from a question you missed",
  },
] as const;

export type MenuItem = { label: string; to: string; description: string; hash?: string };

/** Exam Center menu: the page itself first, then each exam tool. */
export const EXAM_NAV_ITEMS: readonly MenuItem[] = [
  {
    label: "Exam Center",
    to: "/mock-exam",
    description: "Start a test in one click, or pick any exam tool",
  },
  {
    label: "Hard Module 2 simulator",
    to: "/mock-exam",
    hash: "module-two",
    description: "Pro · train on the harder second module for 700+",
  },
  {
    label: "PDF to exam",
    to: "/mock-exam",
    hash: "pdf-exam",
    description: "Pro · turn your own PDF into a test, Question Rain or a question bank",
  },
  {
    label: "Practice exams & papers",
    to: "/real-exams",
    description: "Browse every free full-length and subject test",
  },
  {
    label: "December SAT forecast",
    to: "/december-outlook",
    description: "A free full-length test built from recent SAT patterns",
  },
  {
    label: "Diagnostic",
    to: "/diagnostic",
    description: "A 10-question Reading and Writing check",
  },
  {
    label: "Short timed test",
    to: "/full-test",
    description: "A shorter Reading and Writing test",
  },
];

/** AI Tools menu. The AI Question Assistant is added by the header for student accounts. */
export const AI_TOOL_ITEMS: readonly MenuItem[] = [
  ...AI_NAV_ITEMS,
  {
    label: "Score Boost",
    to: "/dashboard",
    hash: "score-boost",
    description: "Pro · your target score, test date and the skills to fix first",
  },
];

/** Prep menu: learning and practice. */
export const PREP_MENU_ITEMS: readonly MenuItem[] = [
  { label: "Dashboard", to: "/dashboard", description: "Progress, study plan and revision" },
  PRIMARY_NAV_ITEMS[1],
  PRIMARY_NAV_ITEMS[3],
  PRIMARY_NAV_ITEMS[2],
  PRIMARY_NAV_ITEMS[4],
  {
    label: "Question Bank",
    to: "/question-bank",
    description: "English and Math banks with over 6,000 questions each",
  },
  {
    label: "Learning library",
    to: "/learn",
    description: "All lessons, interactive rules and resources",
  },
  PRIMARY_NAV_ITEMS[6],
];

export const COMPETITIVE_NAV_ITEMS = [
  {
    id: "arena",
    label: "Arena overview",
    to: "/competitive",
    search: {},
    description: "See every way to play and earn rewards",
  },
  {
    id: "rain",
    label: "Question Rain",
    to: "/competitive",
    search: { mode: "rain" },
    description: "Race the timer solo or with a group",
  },
  {
    id: "full",
    label: "Full-length Face-off",
    to: "/competitive",
    search: { mode: "full" },
    description: "Take the same timed SAT practice exam",
  },
  {
    id: "tournaments",
    label: "Tournaments",
    to: "/tournaments",
    search: {},
    description: "Join a scheduled team Question Rain event",
  },
  {
    id: "classroom",
    label: "Classroom Games",
    to: "/competitive",
    search: { classGame: "join" },
    description: "Join a live game with your teacher’s code",
  },
  {
    id: "challenges",
    label: "Friend Challenges",
    to: "/challenges",
    search: {},
    description: "Send a friend a test and compare scores",
  },
  {
    id: "ranks",
    label: "Rankings & Ranks",
    to: "/ranks",
    search: {},
    description: "See global standings and the rank ladder",
  },
  {
    id: "rewards",
    label: "Rewards",
    to: "/rewards",
    search: {},
    description: "Redeem fixed-price rewards and track your Pro discount",
  },
  {
    id: "store",
    label: "Credit Store",
    to: "/credit-store",
    search: {},
    description: "Open crates, spin the daily wheel, and manage saved rewards",
  },
] as const;

export function competitiveDestination(
  path: string,
  search: { mode?: unknown; classGame?: unknown } = {},
) {
  if (path.startsWith("/challenge/") || path.startsWith("/compete/")) return "challenges";
  if (path === "/competitive") {
    if (search.classGame) return "classroom";
    return search.mode === "rain" || search.mode === "full" ? search.mode : "arena";
  }
  return COMPETITIVE_NAV_ITEMS.find((item) => item.to === path)?.id;
}

export const QUESTION_BANK_NAV_ITEM = {
  label: "Question Bank",
  to: "/question-bank",
  description: "English and Math banks with over 6,000 questions each",
} as const;

// Detailed tools are also available in search.
export const NAV_ITEMS = [
  ...PRIMARY_NAV_ITEMS,
  ...AI_NAV_ITEMS,
  {
    label: "Learning library",
    to: "/learn",
    description: "All lessons, interactive rules, and resources",
  },
  {
    label: "December SAT forecast",
    to: "/december-outlook",
    description: "Free full-length December practice and the research behind it",
  },
  {
    label: "Teachers Hub",
    to: "/teacher",
    description: "Teacher accounts: courses, community, and your free assistant",
  },
  {
    label: "Practice exam library",
    to: "/mock-exam",
    description: "300 full-length, 150 English, 150 Math and 100 adaptive practice options",
  },
  {
    label: "Test-day rehearsal",
    to: "/mock-exam",
    description: "Focus rehearsal, local camera mirror and printable scratch-paper guide",
  },
  {
    label: "Daily training",
    to: "/training",
    description: "Personalized drills and confidence checks",
  },
  QUESTION_BANK_NAV_ITEM,
  {
    label: "Revision",
    to: "/revision",
    description: "Mistake Lab: recall missed and uncertain questions",
  },
  {
    label: "Rule Lab",
    to: "/rule-lab",
    description: "Interactive grammar: agreement, boundaries, modifiers and transitions",
  },
  {
    label: "Math & Desmos",
    to: "/math-lab",
    description: "Guided graphing strategies and free graphing",
  },
  { label: "Diagnostic", to: "/diagnostic", description: "A short Reading & Writing check" },
  {
    label: "Short timed test",
    to: "/full-test",
    description: "Adaptive Reading & Writing practice",
  },
  { label: "SAT resources", to: "/exams", description: "Official study resources and test dates" },
  { label: "Strategies", to: "/tips", description: "Practical SAT pacing and test-day tips" },
  {
    label: "Pro library",
    to: "/pro",
    description: "Past-paper study guides and study-focus outlooks · $9.99/month",
  },
] as const;

const isMathLesson = (path: string) => getLesson(path.replace("/lesson/", ""))?.category === "Math";

export function navigationSection(path: string) {
  if (competitiveDestination(path)) return "/competitive";
  if (["/dashboard", "/revision", "/mistake-lab", "/review-plan", "/ai-chat"].includes(path))
    return "/dashboard";
  if (
    path.startsWith("/lesson/") ||
    ["/learn", "/rule-lab", "/math-lab", "/videos", "/tips", "/exams"].includes(path)
  )
    return path === "/math-lab" || isMathLesson(path) ? "/math" : "/english";
  if (path.startsWith("/practice") || ["/training", "/question-bank"].includes(path))
    return "/practice";
  if (
    ["/mock-exam", "/diagnostic", "/full-test", "/real-exams", "/december-outlook"].includes(path)
  )
    return "/mock-exam";
  if (path === "/english" || path === "/math" || path === "/vocab") return path;
  if (["/teacher", "/classroom", "/student"].includes(path)) return "/student";
  return "";
}

/** The simple top bar: a Practice menu, three direct links and a More menu. */
export const PRACTICE_MENU_ITEMS: readonly MenuItem[] = [
  { label: "Daily practice", to: "/practice", description: "" },
  { label: "English", to: "/english", description: "" },
  { label: "Math", to: "/math", description: "" },
  { label: "Vocab", to: "/vocab", description: "" },
  { label: "Question bank", to: "/question-bank", description: "" },
];

/** Shown first in the menu, so visitors always know where the home page is. */
export const HOME_LINK: MenuItem = { label: "Home", to: "/home", description: "" };

export const TOP_LINKS: readonly MenuItem[] = [
  { label: "Exams", to: "/mock-exam", description: "" },
  { label: "Learn", to: "/learn", description: "" },
  { label: "Progress", to: "/dashboard", description: "" },
];

export function moreMenuItems(teacher: boolean): readonly MenuItem[] {
  return [
    { label: "Competitive", to: "/competitive", description: "" },
    { label: "AI Chatbot", to: "/ai-chat", description: "" },
    { label: "AI Study Plan", to: "/review-plan", description: "" },
    { label: "AI Mistake Lab", to: "/mistake-lab", description: "" },
    { label: "Score Boost · Pro", to: "/dashboard", hash: "score-boost", description: "" },
    teacher
      ? { label: "Teachers Hub", to: "/teacher", description: "" }
      : { label: "Student Hub", to: "/student", description: "" },
    { label: "Pro membership", to: "/pro", description: "" },
    { label: "Settings", to: "/settings", description: "" },
  ];
}

/** Which top-bar item a page belongs to. */
export function topNavItem(
  path: string,
  search: { assistant?: unknown; mode?: unknown; classGame?: unknown } = {},
): "practice" | "exams" | "learn" | "progress" | "more" | "" {
  if (competitiveDestination(path, search)) return "more";
  if (AI_PATHS.includes(path) || search.assistant === true) return "more";
  if (["/student", "/teacher", "/classroom", "/pro", "/settings"].includes(path)) return "more";
  if (["/dashboard", "/revision"].includes(path)) return "progress";
  const section = navigationSection(path);
  if (section === "/mock-exam") return "exams";
  if (section === "/practice" || ["/english", "/math", "/vocab"].includes(path)) return "practice";
  return section ? "learn" : "";
}

const AI_PATHS = ["/ai-chat", "/review-plan", "/mistake-lab"];

/** Which top-bar menu a page belongs to. */
export function navigationGroup(
  path: string,
  search: { assistant?: unknown; mode?: unknown; classGame?: unknown } = {},
): "prep" | "exams" | "ai" | "competitive" | "" {
  if (competitiveDestination(path, search)) return "competitive";
  if (AI_PATHS.includes(path) || search.assistant === true) return "ai";
  const section = navigationSection(path);
  if (section === "/mock-exam") return "exams";
  return section ? "prep" : "";
}
