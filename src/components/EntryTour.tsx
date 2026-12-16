import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { markWelcomeSeen, welcomeSeen } from "@/lib/welcome-tour";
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
