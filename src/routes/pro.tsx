import { ADAPTIVE_TEST_TOTAL, FREE_TEST_TOTAL } from "@/lib/exam-engine";
import { AI_DAILY_LIMIT, AI_MONTHLY_LIMIT } from "@/lib/ai-usage-limit";
import { CreditDiscountNotice } from "@/components/CreditDiscountNotice";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { PageShell } from "@/components/PageShell";
import { useAuth } from "@/hooks/use-auth";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/pro")({
  component: ProPage,
  head: () => ({
    meta: [
      { title: "Preplira Pro — $9.99/month | Preplira" },
      {
        name: "description",
        content:
          "Optional Preplira Pro: original released-paper study guides, analysis and skills-first study outlooks for $9.99 per month.",
      },
    ],
  }),
});
const db = supabase as unknown as SupabaseClient;
type LibraryItem = {
  id: string;
  title: string;
  kind: string;
  summary: string;
  body: string;
  source_url: string | null;
};
function ProPage() {
  const { user, loading } = useAuth();
  const [access, setAccess] = useState<{ userId: string; period: string; billed: boolean } | null>(
    null,
  );
  const userId = user?.id;
  const pro = access !== null && access.userId === userId;
  const billed = pro && access.billed;
  const [library, setLibrary] = useState<LibraryItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (loading) return undefined;
    if (!userId || !isSupabaseConfigured()) return undefined;
    const id = userId;
    let mounted = true;
    async function load() {
      const { data, error } = await db
        .from("pro_subscriptions")
        .select("status,current_period_end,stripe_customer_id")
        .eq("user_id", id)
        .maybeSingle();
      if (!mounted) return;
      if (error) setError(error.message);
      setLibrary([]);
      if (
        error ||
        !data?.current_period_end ||
        !["active", "trialing"].includes(data.status) ||
        !(Date.parse(data.current_period_end) > Date.now())
      ) {
        setAccess(null);
        return;
      }
      setAccess({
        userId: id,
        period: data.current_period_end,
        billed: Boolean(data.stripe_customer_id),
      });
      const response = await db
        .from("pro_library")
        .select("id,title,kind,summary,body,source_url")
        .order("title");
      if (mounted) {
        setLibrary((response.data ?? []) as LibraryItem[]);
        if (response.error) setError(response.error.message);
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, [loading, userId]);
  async function call(name: string) {
    if (!user) {
      window.location.assign("/auth?returnTo=%2Fpro");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { data, error } = await supabase.functions.invoke(name, { body: {} });
      if (error) throw new Error(error.message);
      if (data?.url && typeof data.url === "string" && data.url.startsWith("https://"))
        window.location.assign(data.url);
      else if (data?.alreadyPro) window.location.reload();
      else throw new Error(data?.error ?? "The billing provider is not configured yet.");
    } catch (err) {
      setError(
        `${err instanceof Error ? err.message : "Could not connect to billing"}. Check your Stripe/Supabase Edge Function setup.`,
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <PageShell
      kicker="Membership"
      title="Meet Pro. Prep with direction."
      intro="Everything essential to practice the SAT stays in Standard. Pro adds exclusive original study analysis, released-paper walkthrough strategies and a realistic skills-first study outlook. All non-adaptive practice tests are free."
    >
      <CreditDiscountNotice />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-card p-7">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Standard
          </div>
          <h2 className="mt-2 font-display text-4xl font-bold">Free</h2>
          <p className="mt-3 text-sm text-muted-foreground">For every student, forever.</p>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              "English and Math hubs with free skill practice",
              "Targeted Reading & Writing lessons",
              "Student dashboard and progress",
              "Homework, courses and private materials",
              `Free Teachers Hub AI assistant (${AI_DAILY_LIMIT} requests per 24 hours)`,
              FREE_TEST_TOTAL.toLocaleString("en-US") + " free non-adaptive practice options",
              "Friend challenges and ranks",
            ].map((f) => (
              <li key={f}>✓ {f}</li>
            ))}
          </ul>
          <Link
            to="/dashboard"
            className="mt-7 inline-block rounded-full border border-ink px-5 py-2.5 text-sm font-semibold"
          >
            Open Standard dashboard
          </Link>
        </div>
        <div className="relative rounded-3xl border-2 border-tomato bg-butter/15 p-7">
          <div className="absolute -top-3 left-6 rounded-full bg-tomato px-4 py-1 text-xs font-bold text-paper">
            PRO MEMBERSHIP
          </div>
          <div className="font-mono text-xs uppercase tracking-wider text-tomato">Preplira Pro</div>
          <h2 className="mt-2 font-display text-5xl font-bold">
            $9.99 <span className="text-lg font-normal text-muted-foreground">USD / month</span>
          </h2>
          <p className="mt-3 text-sm">
            Recurring subscription · cancel anytime · keep access through the paid period.
          </p>
          <div className="mt-4 rounded-xl border border-line bg-card p-4 text-sm">
            <h3 className="font-semibold">Refunds and cancellation</h3>
            <p className="mt-1 leading-6">
              Cancel anytime to stop future charges. Payments are generally non-refundable.
              Exceptions apply when required by law or when Paddle approves a refund.
            </p>
            <Link
              to="/refund-policy"
              className="mt-2 inline-block font-semibold text-tomato underline"
            >
              Read the refund policy
            </Link>
          </div>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              "Everything in Standard",
              "Full and section adaptive Preplira exams",
              ADAPTIVE_TEST_TOTAL + " adaptive practice options",
              `Student AI explanations, drills and review plans (${AI_MONTHLY_LIMIT} shared requests per billing month)`,
              "Original past-paper strategy and study guides",
              "Premium explanation-based practice analysis",
              "Exam-focus study recommendations (not leaked questions)",
              "Growing library of teacher-written resources",
            ].map((f) => (
              <li key={f}>✦ {f}</li>
            ))}
          </ul>
          {pro ? (
            <>
              <div className="mt-6 rounded-xl bg-moss/15 p-3 text-sm font-bold text-moss">
                ✓{" "}
                {billed
                  ? `Pro is active through ${new Date(access.period).toLocaleDateString()}.`
                  : "Complimentary Pro access is active."}
              </div>
              {billed && (
                <button
                  disabled={busy}
                  onClick={() => void call("create-billing-portal")}
                  className="mt-4 rounded-full bg-ink px-6 py-3 font-bold text-paper"
                >
                  Manage subscription ↗
                </button>
              )}
            </>
          ) : (
            <button
              disabled={true}
              onClick={() => void call("create-checkout")}
              className="mt-6 w-full rounded-full bg-tomato px-6 py-3 font-bold text-paper disabled:opacity-50"
            >
              {busy
                ? "Opening secure checkout…"
                : user
                  ? "Pro checkout opens soon"
                  : "Pro checkout opens soon"}
            </button>
          )}
          <p className="mt-3 text-xs text-muted-foreground">Pro checkout is coming soon.</p>
        </div>
      </div>
      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-tomato/50 p-4 text-sm text-tomato"
        >
          {error}
        </div>
      )}
      {pro ? (
        <section className="mt-10">
          <h2 className="font-display text-3xl font-bold">Your Pro library</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Read the study guides included in your Pro membership.
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {library.map((item) => (
              <details key={item.id} className="rounded-2xl border border-line bg-card p-6">
                <summary className="cursor-pointer">
                  <span className="font-mono text-[10px] uppercase text-tomato">
                    {item.kind === "exam-focus" ? "Study-focus outlook" : "Past-paper strategy"}
                  </span>
                  <span className="mt-1 block font-display text-xl font-bold">{item.title}</span>
                  <span className="mt-2 block text-sm text-muted-foreground">{item.summary}</span>
                  <span className="mt-3 inline-block text-sm font-semibold text-tomato">
                    Read analysis +
                  </span>
                </summary>
                <p className="mt-5 whitespace-pre-line border-t border-line pt-4 text-sm leading-7">
                  {item.body}
                </p>
              </details>
            ))}
          </div>
        </section>
      ) : (
        <section className="mt-10 rounded-2xl border border-line bg-card p-7">
          <h2 className="font-display text-2xl font-bold">An honest approach to predictions</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
            No one can reliably know the content of unreleased SAT exams. Pro includes study-focus
            recommendations based on publicly described SAT skill domains and original practice
            analysis—not leaked items, promised future questions, or guaranteed score improvements.
            Official past-paper questions are not rehosted or sold without permission.
          </p>
        </section>
      )}
      <section className="mt-8 rounded-2xl bg-butter/20 p-6">
        <h3 className="font-display text-xl font-bold">Practice at your pace.</h3>
        <p className="mt-2 text-sm">
          All {FREE_TEST_TOTAL.toLocaleString("en-US")} non-adaptive practice options are free. Pro
          adds adaptive exams and student AI tools.
        </p>
        <Link to="/real-exams" className="mt-3 inline-block text-sm font-bold text-tomato">
          Browse practice exams →
        </Link>
      </section>
    </PageShell>
  );
}
