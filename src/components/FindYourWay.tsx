import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

/** The four places in the top menu, named exactly as the menu names them. */
const PLACES = [
  {
    label: "Practice",
    to: "/practice",
    text: "Short sets of English and Math questions, with an explanation for every answer. Start here.",
  },
  {
    label: "Exams",
    to: "/mock-exam",
    text: "Full-length timed tests in the same format as the real SAT.",
  },
  {
    label: "Learn",
    to: "/learn",
    text: "Short lessons on each skill, with worked examples.",
  },
  {
    label: "Progress",
    to: "/dashboard",
    text: "Your score estimate, your weak spots and what to do next.",
  },
] as const;

/** A plain map of the site for first-time visitors: not a tour, just where things are. */
export function FindYourWay() {
  return (
    <section
      id="find-your-way"
      aria-labelledby="find-your-way-title"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-20"
    >
      <div className="border-t border-line pt-10">
        <h2 id="find-your-way-title" className="font-display text-2xl font-semibold">
          Where to find things
        </h2>
        <p className="mt-2 max-w-[62ch] text-sm leading-6 text-muted-foreground">
          Everything is in the menu at the top of every page. Click the Preplira logo or Home to
          come back here. Log in and Sign up are at the top right.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLACES.map((place) => (
            <li key={place.label}>
              <Link
                to={place.to}
                className="block h-full rounded-xl border border-line p-4 transition-colors hover:border-ink"
              >
                <span className="font-display text-xl font-semibold">{place.label} →</span>
                <span className="mt-2 block text-sm leading-6 text-muted-foreground">
                  {place.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          <strong className="text-ink">More</strong> holds Competitive, the AI tools and Pro.
        </p>
      </div>
    </section>
  );
}

const SEEN_KEY = "sel:find-your-way-seen";
const seen = () => {
  try {
    return localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return true;
  }
};
const markSeen = () => {
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Private mode: the note simply shows again next time.
  }
};

/**
 * A one-line note for signed-out visitors who arrive on a page other than Home (for example
 * from a search result). It points to the guide on Home and goes away once closed or followed.
 */
export function FirstVisitNote() {
  const { user, loading } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [show, setShow] = useState(false);
  useEffect(() => {
    setShow(!seen());
  }, []);
  const onHome = pathname === "/home" || pathname === "/";
  useEffect(() => {
    if (onHome && show) markSeen();
  }, [onHome, show]);
  if (!show || loading || user || onHome) return null;
  const dismiss = () => {
    markSeen();
    setShow(false);
  };
  return (
    <div className="border-t border-line bg-butter/20 text-ink">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-sm md:px-6">
        <p>
          New here?{" "}
          <Link
            to="/home"
            hash="find-your-way"
            onClick={dismiss}
            className="font-semibold underline"
          >
            See where everything is
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close this note"
          className="rounded-full p-1 hover:bg-paper"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
