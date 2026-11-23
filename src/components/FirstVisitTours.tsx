import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { PRIMARY_NAV_ITEMS, competitiveDestination } from "@/lib/navigation";
import { SectionTour } from "./SectionTour";

export function FirstVisitTours() {
  const { user, loading } = useAuth();
  const { pathname, search } = useRouterState({ select: (state) => state.location });
  const [visible, setVisible] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const competitive =
    competitiveDestination(pathname, search) &&
    !pathname.startsWith("/challenge/") &&
    !pathname.startsWith("/compete/") &&
    !search["room"] &&
    !search["invite"] &&
    !search["classGame"];
  const prep = PRIMARY_NAV_ITEMS.some(({ to }) => to === pathname);
  const section = competitive ? "competitive" : prep ? "prep" : undefined;
  const prefix = user ? `preplira:tours:${user.id}` : "";
  const allKey = `${prefix}:all`;
  const key = section && user ? `${prefix}:${section}` : null;
  const doneField = `preplira_${section}_tour_done`;
  const eligible = Boolean(
    key &&
    !loading &&
    user?.user_metadata["preplira_welcome_done"] &&
    user?.user_metadata["preplira_section_tours"] === true &&
    !user?.user_metadata[doneField] &&
    !dismissed.includes(key) &&
    !dismissed.includes(allKey),
  );

  useEffect(() => {
    if (!key || !eligible) return;
    try {
      if (localStorage.getItem(key) || localStorage.getItem(allKey)) return;
    } catch {}
    setVisible(key);
  }, [allKey, eligible, key]);

  if (!section || !key || !eligible || visible !== key) return null;

  function dismiss(all: boolean) {
    const storageKey = all ? allKey : key!;
    setDismissed((previous) => [...previous, storageKey]);
    setVisible(null);
    try {
      localStorage.setItem(storageKey, "seen");
    } catch {}
    void supabase.auth
      .updateUser({
        data: all ? { preplira_section_tours: false } : { [doneField]: true },
      })
      .catch(() => undefined);
  }

  return (
    <SectionTour
      key={key}
      section={section}
      onDone={() => dismiss(false)}
      onSkipAll={() => dismiss(true)}
    />
  );
}
