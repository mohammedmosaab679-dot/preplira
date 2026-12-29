import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { PageShell } from "@/components/PageShell";
import { ProgressBackup } from "@/components/ProgressBackup";
import { StudyReminders } from "@/components/StudyReminders";
import { useAuth } from "@/hooks/use-auth";
import { setMenuLayout, useMenuLayout } from "@/lib/menu-layout";
import { NO_INDEX } from "@/lib/seo";
import { changeSettings, useSiteSettings } from "@/lib/site-settings";
import { REPLAY_EVENT } from "@/lib/welcome-tour";

export const Route = createFileRoute("/settings")({
  component: Settings,
  head: () => ({ meta: [{ title: "Settings | Preplira" }, NO_INDEX] }),
});

const TEST_DAY_KEY = "preplira-test-day-mode";

function Row({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
      <div className="max-w-[46ch]">
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{note}</p>
      </div>
      {children}
    </div>
  );
}

function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly (readonly [T, string])[];
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(([id, text]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={`rounded-full border px-4 py-2 text-sm font-semibold ${
            value === id
              ? "border-tomato bg-tomato text-tomato-ink"
              : "border-line hover:border-tomato"
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

function Switch({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`relative h-7 w-12 shrink-0 rounded-full border transition-colors ${on ? "border-tomato bg-tomato" : "border-line bg-muted"}`}
    >
      <span
        aria-hidden="true"
        className={`absolute left-0.5 top-0.5 size-5.5 rounded-full bg-card shadow transition-transform ${on ? "translate-x-5" : ""}`}
      />
    </button>
  );
}

function Settings() {
  const { user } = useAuth();
  const { theme, motion, text } = useSiteSettings();
  const { layout } = useMenuLayout();
  const [testDay, setTestDay] = useState(false);
  useEffect(() => {
    try {
      setTestDay(localStorage.getItem(TEST_DAY_KEY) === "1");
    } catch {
      /* Storage is blocked: the default stays off. */
    }
  }, []);

  return (
    <PageShell
      kicker="Account"
      title="Settings"
      intro="Display and practice choices are saved on this device."
    >
      <div className="grid max-w-3xl gap-6">
        <section className="lab-card p-6">
          <h2 className="font-display text-2xl">Display</h2>
          <div className="mt-2 divide-y divide-line">
            <Row
              title="Reduce animation"
              note="Stops falling snow, moving backgrounds, page effects and smooth scrolling."
            >
              <Switch
                label="Reduce animation"
                on={motion === "reduced"}
                onChange={(on) => changeSettings({ motion: on ? "reduced" : "system" })}
              />
            </Row>
            <Row title="Theme" note="Device follows your phone or computer.">
              <Choice
                label="Theme"
                value={theme}
                options={[
                  ["system", "Device"],
                  ["light", "Light"],
                  ["dark", "Dark"],
                ]}
                onChange={(value) => changeSettings({ theme: value })}
              />
            </Row>
            <Row title="Text size" note="Makes most text and buttons bigger on every page.">
              <Choice
                label="Text size"
                value={text}
                options={[
                  ["normal", "Normal"],
                  ["large", "Large"],
                  ["larger", "Larger"],
                ]}
                onChange={(value) => changeSettings({ text: value })}
              />
            </Row>
            <div className="hidden lg:block">
              <Row title="Menu" note="Across the top, or down the left side.">
                <Choice
                  label="Menu"
                  value={layout}
                  options={[
                    ["top", "Top bar"],
                    ["side", "Sidebar"],
                  ]}
                  onChange={setMenuLayout}
                />
              </Row>
            </div>
          </div>
        </section>
        <section className="lab-card p-6">
          <h2 className="font-display text-2xl">Practice</h2>
          <div className="mt-2 divide-y divide-line">
            <Row
              title="Test day mode"
              note="SAT practice tests need fullscreen, block right-click and count each time you leave the tab."
            >
              <Switch
                label="Test day mode"
                on={testDay}
                onChange={(on) => {
                  setTestDay(on);
                  try {
                    localStorage.setItem(TEST_DAY_KEY, on ? "1" : "0");
                  } catch {
                    /* You can still turn it on when a test starts. */
                  }
                }}
              />
            </Row>
            <Row title="Site tour" note="See the short introduction again.">
              <button
                type="button"
                className="lab-button-secondary"
                onClick={() => window.dispatchEvent(new Event(REPLAY_EVENT))}
              >
                Play the tour
              </button>
            </Row>
          </div>
        </section>
        {user && <StudyReminders />}
        <ProgressBackup />
        <section className="lab-card flex flex-wrap gap-3 p-6">
          <h2 className="w-full font-display text-2xl">Account</h2>
          {user ? (
            <Link to="/pro" className="lab-button-secondary">
              Membership and billing
            </Link>
          ) : (
            <Link to="/auth" search={{ returnTo: "/settings" }} className="lab-button-secondary">
              Log in
            </Link>
          )}
          <Link to="/privacy" className="lab-button-secondary">
            Privacy and your data
          </Link>
        </section>
      </div>
    </PageShell>
  );
}
