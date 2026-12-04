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
    label: "Exams",
    to: "/real-exams",
    description: "Free full-length and subject practice, plus Pro adaptive exams",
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
    return "/real-exams";
  if (path === "/english" || path === "/math" || path === "/vocab") return path;
  if (["/teacher", "/classroom", "/student"].includes(path)) return "/student";
  return "";
}
