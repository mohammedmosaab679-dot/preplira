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
    description:
      "1,000 free tests, including 200 New Questions exams, and 200 Pro adaptive options",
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

// Detailed tools are also available in search.
export const NAV_ITEMS = [
  ...PRIMARY_NAV_ITEMS,
  ...AI_NAV_ITEMS,
  {
    label: "Credit Store",
    to: "/credit-store",
    description: "Open reward crates and spin the free daily wheel",
  },
  {
    label: "Competitive practice",
    to: "/competitive",
    description: "Shared full-length mocks, solo play, and timed Question Rain",
  },
  {
    label: "Learning library",
    to: "/learn",
    description: "All lessons, interactive rules, and resources",
  },
  {
    label: "December outlook",
    to: "/december-outlook",
    description: "Free source-based preparation guidance for December",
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
  {
    label: "Question bank",
    to: "/question-bank",
    description: "Search questions, save bookmarks and build a custom drill",
  },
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
  { label: "Challenges", to: "/challenges", description: "Compete with friends on matched tests" },
  { label: "Ranks", to: "/ranks", description: "Verified competition standings" },
  { label: "Rewards", to: "/rewards", description: "Achievements and earned credits" },
  {
    label: "Pro library",
    to: "/pro",
    description: "Past-paper study guides and study-focus outlooks · $7.99/month",
  },
] as const;

export function navigationSection(path: string) {
  if (
    [
      "/dashboard",
      "/revision",
      "/mistake-lab",
      "/review-plan",
      "/ai-chat",
      "/challenges",
      "/ranks",
      "/rewards",
      "/credit-store",
    ].includes(path)
  )
    return "/dashboard";
  if (
    path.startsWith("/lesson/") ||
    ["/learn", "/rule-lab", "/math-lab", "/videos", "/tips", "/exams", "/pro"].includes(path)
  )
    return path === "/math-lab" || path === "/math" ? "/math" : "/english";
  if (path.startsWith("/practice") || ["/training", "/question-bank"].includes(path))
    return "/practice";
  if (
    [
      "/mock-exam",
      "/diagnostic",
      "/full-test",
      "/real-exams",
      "/december-outlook",
      "/competitive",
      "/tournaments",
    ].includes(path)
  )
    return "/real-exams";
  if (path === "/english" || path === "/math" || path === "/vocab") return path;
  if (["/teacher", "/classroom", "/student"].includes(path)) return "/student";
  return "";
}
