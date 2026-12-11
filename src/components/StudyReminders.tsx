import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { VAPID_PUBLIC_KEY } from "@/worker/reminders.mjs";

const db = supabase as unknown as SupabaseClient;
type State = "checking" | "off" | "on" | "blocked" | "unsupported";

const keyBytes = (value: string) =>
  Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

const supported = () =>
  "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

export function StudyReminders() {
  const [state, setState] = useState<State>("checking");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!supported()) return setState("unsupported");
    if (Notification.permission === "denied") return setState("blocked");
    void navigator.serviceWorker
      .getRegistration("/reminder-sw.js")
      .then((registration) => registration?.pushManager.getSubscription())
      .then(
        (subscription) => setState(subscription ? "on" : "off"),
        () => setState("off"),
      );
  }, []);

  async function turnOn() {
    if ((await Notification.requestPermission()) !== "granted") {
      setState(Notification.permission === "denied" ? "blocked" : "off");
      return;
    }
    await navigator.serviceWorker.register("/reminder-sw.js");
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: keyBytes(VAPID_PUBLIC_KEY),
    });
    const { error } = await db.rpc("save_push_subscription", { _endpoint: subscription.endpoint });
    if (error) {
      await subscription.unsubscribe();
      throw error;
    }
    setState("on");
  }

  async function turnOff() {
    const registration = await navigator.serviceWorker.getRegistration("/reminder-sw.js");
    const subscription = await registration?.pushManager.getSubscription();
    if (subscription) {
      const { error } = await db.rpc("delete_push_subscription", {
        _endpoint: subscription.endpoint,
      });
      if (error) throw error;
      await subscription.unsubscribe();
    }
    setState("off");
  }

  function run(action: () => Promise<void>) {
    setBusy(true);
    setFailed(false);
    void action()
      .catch(() => setFailed(true))
      .finally(() => setBusy(false));
  }

  if (state === "checking") return null;
  return (
    <section className="lab-card flex flex-wrap items-center justify-between gap-4 p-5">
      <div className="flex items-start gap-3">
        <Bell size={20} className="mt-1 shrink-0 text-tomato" aria-hidden="true" />
        <div>
          <h2 className="font-display text-xl">Streak reminders</h2>
          <p className="mt-1 max-w-[52ch] text-sm text-muted-foreground">
            {state === "unsupported"
              ? "This browser can’t show reminders. On iPhone, tap Share, then Add to Home Screen, and open Preplira from there."
              : state === "blocked"
                ? "Notifications are blocked for Preplira. Allow them in your browser settings to get reminders."
                : state === "on"
                  ? "On for this device. We’ll remind you in the evening if your streak is about to end."
                  : "Get one notification in the evening, only on days your streak is about to end."}
          </p>
          {failed && (
            <p role="alert" className="mt-1 text-sm font-medium">
              That didn’t work. Please try again.
            </p>
          )}
        </div>
      </div>
      {(state === "off" || state === "on") && (
        <button
          type="button"
          disabled={busy}
          className="rounded-full border border-line px-5 py-2 text-sm font-semibold"
          onClick={() => run(state === "on" ? turnOff : turnOn)}
        >
          {state === "on" ? "Turn off" : "Remind me"}
        </button>
      )}
    </section>
  );
}
