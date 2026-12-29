import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { useMenuLayout } from "@/lib/menu-layout";
import { trackFromPath } from "@/lib/track";
import {
  markSectionTourSeen,
  markWelcomeSeen,
  REPLAY_EVENT,
  sectionTourSeen,
  welcomeSeen,
  type SectionTourId,
} from "@/lib/welcome-tour";
import { SECTION_TOURS } from "./section-tours";
import { WelcomeTour } from "./WelcomeTour";

/** Sign-in has its own copy of the tour; invite links must open straight away. */
const SKIP = ["/auth", "/reset-password", "/challenge/", "/compete/"];

/** Earlier visits left progress, settings or saved work under these prefixes. */
function visitedBefore() {
  try {
    return Object.keys(localStorage).some(
      (key) => key.startsWith("sel:") || key.startsWith("sel-") || key.startsWith("sat-"),
    );
  } catch {
    return false;
  }
}

/** Read once when the app loads, before any page saves something of its own. */
const RETURNING = typeof window !== "undefined" && visitedBefore();

/** The menu question covers wide screens only, so the section tour waits for it only there. */
const wide = () =>
  typeof window.matchMedia === "function" && window.matchMedia("(min-width: 1024px)").matches;

/** Shown on the first visit to ACT or AP, and again from the "Take the tour" button. */
function SectionEntryTour({ id }: { id: SectionTourId }) {
  const { ask } = useMenuLayout();
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!sectionTourSeen(id)) setShow(true);
    const replay = () => setShow(true);
    window.addEventListener(REPLAY_EVENT, replay);
    return () => window.removeEventListener(REPLAY_EVENT, replay);
  }, [id]);
  if (!show || (ask && wide())) return null;
  return (
    <WelcomeTour
      teacher={false}
      section={SECTION_TOURS[id]}
      onDone={() => {
        markSectionTourSeen(id);
        setShow(false);
      }}
    />
  );
}

/** Everyone sees the welcome tour once when they first enter, signed in or not. */
export function EntryTour() {
  const { user, loading } = useAuth();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (loading || welcomeSeen()) return;
    // People who used Preplira before today skip the tour and go straight to the menu choice.
    if (user?.user_metadata?.["preplira_welcome_done"] || RETURNING) markWelcomeSeen();
    else setShow(true);
  }, [loading, user]);
  // The Settings page plays the tour again on request.
  useEffect(() => {
    const replay = () => setShow(true);
    window.addEventListener(REPLAY_EVENT, replay);
    return () => window.removeEventListener(REPLAY_EVENT, replay);
  }, []);
  // Someone who starts in ACT or AP sees that tour, and the SAT one when they first open SAT.
  const section = trackFromPath(pathname);
  if (section === "est") return null;
  if (section !== "sat") return <SectionEntryTour key={section} id={section} />;
  if (!show || loading || SKIP.some((path) => pathname.startsWith(path))) return null;
  return (
    <WelcomeTour
      teacher={false}
      guest={!user}
      onDone={() => {
        markWelcomeSeen();
        setShow(false);
      }}
    />
  );
}
