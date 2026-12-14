import type { SupabaseClient } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";

/** Pages that are counted. Keep in step with record_page_view in migration 0025. */
export const COUNTED_PAGES = new Set(
  [
    "home about ai-chat auth challenge challenges classroom compete competitive credit-store",
    "dashboard december-outlook desmos-practice diagnostic english exams full-test learn lesson",
    "math math-lab mistake-lab mock-exam practice pro question-bank ranks real-exams review-plan",
    "revision rewards rule-lab student teacher tips tournaments training videos vocab",
  ]
    .join(" ")
    .split(" ")
    .map((name) => `/${name}`),
);

/** `/lesson/commas` counts as `/lesson`, so no ids are ever sent. */
export function countedPage(pathname: string): string | undefined {
  const page = `/${pathname.split("/")[1] ?? ""}`;
  return COUNTED_PAGES.has(page) ? page : undefined;
}

const OWNER_DEVICE_KEY = "sel:owner-device";

/** Set when the owner's stats page loads, so the owner's own browsing is left out of the counts. */
export function markOwnerDevice() {
  try {
    localStorage.setItem(OWNER_DEVICE_KEY, "1");
  } catch {
    // Storage blocked: this device keeps being counted.
  }
}

export function isOwnerDevice() {
  try {
    return localStorage.getItem(OWNER_DEVICE_KEY) === "1";
  } catch {
    return false;
  }
}

/** Adds one anonymous view on the live site. Failures are ignored: stats never affect a page. */
export function recordPageView(pathname: string) {
  const page = countedPage(pathname);
  if (!page || window.location.hostname !== "preplira.fyi" || !isSupabaseConfigured()) return;
  if (isOwnerDevice()) return;
  void (supabase as unknown as SupabaseClient).rpc("record_page_view", { _page: page }).then(
    () => undefined,
    () => undefined,
  );
}
