import type { Act2SubjectId } from "./act2/subjects";
import { actFormsForSeries } from "./act-meta";

/**
 * Preplira covers three tests. The URL decides which one a page belongs to, so the theme is
 * right on the first server render and never flashes: /act/* is ACT, /ap/* is AP, the rest is SAT.
 */
export type Track = "sat" | "act" | "ap";

export const TRACKS: readonly Track[] = ["sat", "act", "ap"];

export const TRACK_INFO: Record<Track, { label: string; name: string; home: string }> = {
  sat: { label: "SAT", name: "SAT", home: "/home" },
  act: { label: "ACT", name: "ACT", home: "/act" },
  ap: { label: "AP", name: "AP exams", home: "/ap" },
};

export function trackFromPath(pathname: string): Track {
  if (pathname === "/act" || pathname.startsWith("/act/")) return "act";
  if (pathname === "/ap" || pathname.startsWith("/ap/")) return "ap";
  return "sat";
}

/** The two tests a student can switch to from the current one. */
export function otherTracks(current: Track): Track[] {
  return TRACKS.filter((track) => track !== current);
}

export type TrackLink = {
  label: string;
  to: string;
  description: string;
  hash?: string;
  search?: { test?: 1 | 2; subject?: Act2SubjectId };
};

export type TrackNav = {
  home: TrackLink;
  practiceLabel: string;
  practice: readonly TrackLink[];
  links: readonly TrackLink[];
  more: readonly TrackLink[];
};

export const ACT_NAV: TrackNav = {
  home: { label: "Home", to: "/act", description: "" },
  practiceLabel: "Practice",
  practice: [
    {
      label: "Practice by topic",
      to: "/act/practice",
      description: "Subject, topic, size, timer and correction",
    },
    {
      label: "Question bank",
      to: "/act/bank",
      description: "Every question by subject and difficulty",
    },
    { label: "English", to: "/act/english", description: "Grammar, punctuation and rhetoric" },
    { label: "Math", to: "/act/math", description: "Algebra through trigonometry" },
    { label: "Reading", to: "/act/reading", description: "Passages and evidence" },
    { label: "Science", to: "/act/science", description: "Data, experiments and viewpoints" },
    { label: "Writing", to: "/act/writing", description: "The optional essay" },
  ],
  links: [
    {
      label: "ACT 1",
      to: "/act/exams",
      search: { test: 1 },
      description: `${actFormsForSeries(1) + actFormsForSeries(2)} full tests`,
    },
    {
      label: "ACT 2",
      to: "/act/exams",
      search: { subject: "math1" },
      description: "Math 1, Math 2, Biology and Chemistry",
    },
    { label: "Progress", to: "/act/progress", description: "" },
  ],
  more: [
    { label: "Learn: strategies and format", to: "/act/learn", description: "" },
    { label: "ACT 2 study notes", to: "/act/study/math1", description: "" },
    { label: "Scoring guide", to: "/act/learn", hash: "scoring", description: "" },
    { label: "Test-day checklist", to: "/act/learn", hash: "test-day", description: "" },
  ],
};

export const AP_NAV: TrackNav = {
  home: { label: "Home", to: "/ap", description: "" },
  practiceLabel: "Subjects",
  practice: [
    { label: "All subjects", to: "/ap/subjects", description: "Every AP course in one place" },
    { label: "Question bank", to: "/ap/bank", description: "Every question by subject and unit" },
    { label: "Calculus AB", to: "/ap/calculus-ab", description: "" },
    { label: "Biology", to: "/ap/biology", description: "" },
    { label: "Chemistry", to: "/ap/chemistry", description: "" },
    { label: "U.S. History", to: "/ap/us-history", description: "" },
    { label: "English Language", to: "/ap/english-language", description: "" },
    { label: "Psychology", to: "/ap/psychology", description: "" },
  ],
  links: [
    { label: "Practice", to: "/ap/practice", description: "" },
    { label: "Exams", to: "/ap/exams", description: "" },
    { label: "Progress", to: "/ap/progress", description: "" },
  ],
  more: [
    { label: "Learn", to: "/ap/learn", description: "" },
    { label: "How AP scores work", to: "/ap/learn", hash: "scoring", description: "" },
    { label: "Study plan by month", to: "/ap/learn", hash: "plan", description: "" },
    { label: "Exam formats", to: "/ap/exams", description: "" },
  ],
};

export function trackNav(track: Track): TrackNav | null {
  if (track === "act") return ACT_NAV;
  if (track === "ap") return AP_NAV;
  return null;
}

/** Is a track link the current page? Subject and section pages count toward their menu. */
export function isTrackLinkCurrent(link: TrackLink, pathname: string, search?: unknown) {
  if (link.hash) return false;
  const path = pathname.replace(/\/$/, "") || "/";
  if (path !== link.to) return false;
  if (!link.search) return true;
  const subject = (search as { subject?: unknown } | undefined)?.subject;
  return Boolean(subject) === Boolean(link.search.subject);
}

/** Which top-bar item of a track a page belongs to: section and subject pages open the menu. */
export function trackNavItem(nav: TrackNav, pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  if (path === nav.home.to) return "home";
  const link = nav.links.find((item) => item.to === path);
  if (link) return link.to;
  if (nav.more.some((item) => item.to === path)) return "more";
  return "practice";
}

/** The record each finished set leaves, so the ACT and AP progress pages have something real. */
export type TrackAttempt = {
  track: "act" | "ap";
  area: string;
  areaLabel: string;
  correct: number;
  total: number;
  seconds: number;
  at: string;
};

const ATTEMPTS_KEY = "preplira:track-attempts";

export function readAttempts(track: "act" | "ap"): TrackAttempt[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(localStorage.getItem(ATTEMPTS_KEY) ?? "[]") as unknown;
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (item): item is TrackAttempt =>
        Boolean(item) &&
        typeof item === "object" &&
        (item as TrackAttempt).track === track &&
        typeof (item as TrackAttempt).correct === "number" &&
        typeof (item as TrackAttempt).total === "number",
    );
  } catch {
    return [];
  }
}

export function saveAttempt(attempt: TrackAttempt) {
  try {
    const raw = JSON.parse(localStorage.getItem(ATTEMPTS_KEY) ?? "[]") as unknown;
    const list = Array.isArray(raw) ? raw : [];
    list.push(attempt);
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(list.slice(-200)));
  } catch {
    /* Storage can be full or blocked; the result still shows on screen. */
  }
}

export function clearAttempts(track: "act" | "ap") {
  try {
    const raw = JSON.parse(localStorage.getItem(ATTEMPTS_KEY) ?? "[]") as unknown;
    const list = Array.isArray(raw) ? raw : [];
    localStorage.setItem(
      ATTEMPTS_KEY,
      JSON.stringify(list.filter((item: TrackAttempt) => item?.track !== track)),
    );
  } catch {
    /* Nothing to clear. */
  }
}
