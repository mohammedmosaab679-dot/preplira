import { useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { useServerFn } from "@tanstack/react-start";
import {
  Copy,
  Download,
  ExternalLink,
  Link as LinkIcon,
  Plus,
  Sparkles,
  Check,
  CalendarDays,
} from "lucide-react";
import { hubDb, checkHub } from "@/hooks/use-teacher-workspace";
import {
  SOCIAL_PLATFORMS,
  socialAccountSchema,
  socialPostText,
  type SocialAccountInput,
  type SocialAccount,
  type SocialPlan,
} from "@/lib/social-planner";
import { createSocialPlan } from "@/lib/social-planner.functions";

const empty: SocialAccountInput = {
  platform: "Instagram",
  display_name: "",
  profile_url: "",
  audience: "",
  voice: "",
  goal: "",
};
export function SocialPlanner({ user }: { user: User }) {
  const [accounts, setAccounts] = useState<SocialAccount[]>([]),
    [selected, setSelected] = useState(""),
    [form, setForm] = useState<SocialAccountInput>(empty),
    [plans, setPlans] = useState<SocialPlan[]>([]),
    [activePlan, setActivePlan] = useState<SocialPlan | null>(null);
  const [brief, setBrief] = useState(""),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState(""),
    [tick, setTick] = useState(0),
    [editing, setEditing] = useState(true),
    [loading, setLoading] = useState(true);
  const generate = useServerFn(createSocialPlan);
  const planVersion = useRef(0);
  useEffect(() => {
    const account = accounts.find((item) => item.id === selected);
    if (account) {
      setForm(account);
      setEditing(false);
    }
  }, [selected, accounts]);
  useEffect(() => {
    let active = true;
    async function load() {
      const result = await hubDb()
        .from("teacher_social_accounts")
        .select("*")
        .eq("teacher_id", user.id)
        .order("created_at", { ascending: false });
      checkHub(result.error);
      if (active) {
        const rows = result.data as SocialAccount[];
        setAccounts(rows);
        setSelected((old) => (rows.some((row) => row.id === old) ? old : (rows[0]?.id ?? "")));
      }
    }
    void load()
      .catch(() => {
        if (active)
          setNotice(
            "Your social accounts could not load. Please check the connection with the site owner.",
          );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user.id, tick]);
  useEffect(() => {
    const version = ++planVersion.current;
    setPlans([]);
    setActivePlan(null);
    if (!selected) return;
    let active = true;
    void (async () => {
      const result = await hubDb()
        .from("teacher_content_plans")
        .select("*")
        .eq("account_id", selected)
        .order("created_at", { ascending: false })
        .limit(20);
      checkHub(result.error);
      if (active && version === planVersion.current) {
        setPlans(result.data as SocialPlan[]);
        setActivePlan((result.data?.[0] as SocialPlan) ?? null);
      }
    })().catch(() => {
      if (active) setNotice("Saved content plans could not load. Please try refreshing.");
    });
    return () => {
      active = false;
    };
  }, [selected, tick]);
  function choose(account: SocialAccount) {
    setSelected(account.id);
    setForm(account);
    setEditing(false);
    setNotice("");
  }
  async function save(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      const data = socialAccountSchema.parse(form);
      const result = selected
        ? await hubDb()
            .from("teacher_social_accounts")
            .update(data)
            .eq("id", selected)
            .eq("teacher_id", user.id)
            .select()
            .single()
        : await hubDb()
            .from("teacher_social_accounts")
            .insert({ ...data, teacher_id: user.id })
            .select()
            .single();
      checkHub(result.error);
      setSelected(result.data.id);
      setEditing(false);
      setTick((old) => old + 1);
      setNotice("Account details saved privately. You're ready to plan posts.");
    } catch {
      setNotice(
        "Could not save this account. Use a full public profile URL, such as https://www.instagram.com/yourname/.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function prepare(event: React.FormEvent) {
    event.preventDefault();
    if (!selected) return;
    const version = ++planVersion.current;
    setBusy(true);
    setNotice("");
    try {
      const result = await generate({ data: { accountId: selected, brief } });
      if (version !== planVersion.current) return;
      if ("error" in result) setNotice(result.error);
      else {
        setPlans((old) => [result.plan, ...old]);
        setActivePlan(result.plan);
        setNotice("Your content plan is ready. Review each caption before using it.");
      }
    } catch {
      setNotice("Could not reach the social planner. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Caption copied. Paste it into your social app when you're ready.");
    } catch {
      setNotice(
        "Copy is unavailable in this browser. Select the caption text and copy it manually.",
      );
    }
  }
  function download() {
    if (!activePlan) return;
    const text = `# ${activePlan.title}\n\n${activePlan.content.strategy}\n\n${activePlan.content.recommendations.map((item) => `- ${item}`).join("\n")}\n\n${activePlan.content.posts.map((post) => `## Day ${post.day} · ${post.format}\n\n${socialPostText(post)}\n\nVisual direction: ${post.visual}`).join("\n\n")}`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/markdown" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "social-content-plan.md";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const account = accounts.find((item) => item.id === selected);
  return (
    <section className="mb-9" aria-labelledby="social-planner-title">
      <div className="rounded-3xl bg-moss/10 p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="lab-eyebrow text-moss">Your creative corner · Free teacher AI</span>
            <h2 id="social-planner-title" className="mt-3 font-display text-3xl">
              Teach well. Share something worth saving.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
              Add your Instagram or another social profile. Shape a voice, find your next idea, and
              turn it into a thoughtful week of posts.
            </p>
          </div>
          <Sparkles size={27} className="shrink-0 text-moss" />
        </div>
      </div>
      {notice && (
        <p role="status" className="mt-4 rounded-xl bg-butter/20 p-4 text-sm">
          {notice}
        </p>
      )}
      <div className="mt-5 grid gap-5 lg:grid-cols-[310px_1fr]">
        <aside className="space-y-4">
          <div className="teacher-panel">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl">Your channels</h3>
              <button
                aria-label="Add social account"
                disabled={busy}
                className="grid size-8 place-items-center rounded-full border border-line"
                onClick={() => {
                  setSelected("");
                  setForm(empty);
                  setEditing(true);
                  setActivePlan(null);
                }}
              >
                <Plus size={15} />
              </button>
            </div>
            <div className="mt-4 space-y-2">
              {accounts.map((item) => (
                <button
                  key={item.id}
                  onClick={() => choose(item)}
                  className={`w-full rounded-xl border p-3 text-left ${selected === item.id ? "border-moss bg-moss/8" : "border-line"}`}
                >
                  <strong className="block text-sm">{item.display_name}</strong>
                  <small className="mt-1 block text-xs text-muted-foreground">
                    {item.platform}
                  </small>
                </button>
              ))}
              {loading && <p className="text-xs text-muted-foreground">Loading saved accounts…</p>}
            </div>
            {account && !editing && (
              <>
                <a
                  className="mt-4 flex items-center gap-2 break-all text-xs font-semibold text-moss"
                  href={account.profile_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open profile
                  <ExternalLink size={13} />
                </a>
                <button
                  onClick={() => {
                    setForm(account);
                    setEditing(true);
                  }}
                  className="mt-3 text-xs underline"
                >
                  Edit account details
                </button>
              </>
            )}
          </div>
          {(editing || !accounts.length) && (
            <form onSubmit={save} className="teacher-panel grid gap-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <LinkIcon size={15} />
                Add your account details
              </h3>
              <label className="text-xs font-semibold">
                App
                <select
                  className="lab-input mt-1"
                  value={form.platform}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      platform: event.target.value as SocialAccountInput["platform"],
                    })
                  }
                >
                  {SOCIAL_PLATFORMS.map((platform) => (
                    <option key={platform}>{platform}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold">
                Account name
                <input
                  required
                  maxLength={100}
                  className="lab-input mt-1"
                  placeholder="Your teaching brand"
                  value={form.display_name}
                  onChange={(event) => setForm({ ...form, display_name: event.target.value })}
                />
              </label>
              <label className="text-xs font-semibold">
                Profile URL
                <input
                  required
                  type="url"
                  maxLength={2000}
                  className="lab-input mt-1"
                  placeholder="https://www.instagram.com/yourname/"
                  value={form.profile_url}
                  onChange={(event) => setForm({ ...form, profile_url: event.target.value })}
                />
              </label>
              <label className="text-xs font-semibold">
                Who do you teach?
                <textarea
                  maxLength={1000}
                  className="lab-input mt-1"
                  placeholder="e.g. Egyptian SAT students and their parents"
                  value={form.audience}
                  onChange={(event) => setForm({ ...form, audience: event.target.value })}
                />
              </label>
              <label className="text-xs font-semibold">
                Your voice
                <input
                  maxLength={1000}
                  className="lab-input mt-1"
                  placeholder="Warm, clear, witty, bilingual…"
                  value={form.voice}
                  onChange={(event) => setForm({ ...form, voice: event.target.value })}
                />
              </label>
              <label className="text-xs font-semibold">
                Your goal
                <textarea
                  maxLength={1000}
                  className="lab-input mt-1"
                  placeholder="Help students learn and introduce my December course"
                  value={form.goal}
                  onChange={(event) => setForm({ ...form, goal: event.target.value })}
                />
              </label>
              <button disabled={busy} className="lab-button justify-center disabled:opacity-40">
                Save account details
                <Check size={14} />
              </button>
            </form>
          )}
          <p className="px-2 text-[11px] leading-6 text-muted-foreground">
            Your account details and plans are private. A profile link does not connect or authorize
            the app. Advice uses the details you supply, not live account analytics.
          </p>
        </aside>
        <div className="min-w-0 space-y-5">
          <form onSubmit={prepare} className="teacher-panel">
            <h3 className="font-display text-2xl">What's your next good idea?</h3>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              Ask for content advice, a course launch, grammar carousels, engaging video scripts, or
              a balanced weekly plan.
            </p>
            <textarea
              aria-label="Social content brief"
              required
              minLength={5}
              maxLength={2000}
              className="lab-input mt-4 min-h-28"
              placeholder="Make a week of Instagram posts: a grammar carousel, a 30-second SAT tip reel, and a friendly invitation to my course…"
              value={brief}
              onChange={(event) => setBrief(event.target.value)}
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[10px] text-muted-foreground">
                3 free teacher AI requests/day across the Hub.
              </span>
              <button disabled={busy || !selected} className="lab-button disabled:opacity-40">
                {busy ? "Creating…" : "Create content plan"}
                <Sparkles size={15} />
              </button>
            </div>
            <p className="mt-3 text-[10px] leading-5 text-muted-foreground">
              Saved account details and your brief are sent to OpenAI when you create a plan. Posts
              stay as drafts for you to review and copy; nothing is sent to a social app.
            </p>
          </form>
          {plans.length > 0 && (
            <label className="block text-xs font-semibold">
              Saved content plans
              <select
                aria-label="Saved social plans"
                className="lab-input mt-2"
                value={activePlan?.id ?? ""}
                onChange={(event) =>
                  setActivePlan(plans.find((plan) => plan.id === event.target.value) ?? null)
                }
              >
                {plans.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.title} · {plan.status === "used" ? "Used outside Lab" : "Draft"}
                  </option>
                ))}
              </select>
            </label>
          )}
          {activePlan ? (
            <section className="space-y-4">
              <div className="teacher-panel">
                <span className="lab-eyebrow text-moss">Your content direction</span>
                <h3 className="mt-3 font-display text-2xl">{activePlan.title}</h3>
                <p className="mt-3 text-sm leading-7">{activePlan.content.strategy}</p>
                <ul className="mt-4 list-disc space-y-2 pl-4 text-xs leading-6 text-muted-foreground">
                  {activePlan.content.recommendations.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-4">
                  <button
                    className="flex items-center gap-2 text-xs font-semibold"
                    onClick={download}
                  >
                    <Download size={14} />
                    Download plan
                  </button>
                  <button
                    disabled={busy || activePlan.status === "used"}
                    className="flex items-center gap-2 text-xs font-semibold text-moss disabled:opacity-40"
                    onClick={async () => {
                      setBusy(true);
                      try {
                        const result = await hubDb()
                          .from("teacher_content_plans")
                          .update({ status: "used" })
                          .eq("id", activePlan.id)
                          .eq("teacher_id", user.id);
                        checkHub(result.error);
                        setPlans((old) =>
                          old.map((plan) =>
                            plan.id === activePlan.id ? { ...plan, status: "used" } : plan,
                          ),
                        );
                        setActivePlan({ ...activePlan, status: "used" });
                        setNotice(
                          "Marked as used outside Preplira. No post was published by this site.",
                        );
                      } catch {
                        setNotice("Could not update the plan status.");
                      } finally {
                        setBusy(false);
                      }
                    }}
                  >
                    <Check size={14} />
                    {activePlan.status === "used" ? "Used outside Lab" : "Mark plan as used"}
                  </button>
                </div>
              </div>
              {activePlan.content.posts
                .slice()
                .sort((a, b) => a.day - b.day)
                .map((post) => (
                  <article key={post.day} className="teacher-panel">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wide text-moss">
                        <CalendarDays size={13} />
                        Day {post.day} · {post.format}
                      </span>
                      <button
                        className="flex items-center gap-2 text-xs font-semibold"
                        onClick={() => void copy(socialPostText(post))}
                      >
                        <Copy size={13} />
                        Copy caption
                      </button>
                    </div>
                    <h4 className="mt-4 font-display text-2xl">{post.hook}</h4>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-7">{post.caption}</p>
                    <p className="mt-3 text-sm font-semibold">{post.callToAction}</p>
                    <p className="mt-3 text-xs text-moss">
                      {post.hashtags.map((tag) => `#${tag.replace(/^#+/, "")}`).join(" ")}
                    </p>
                    <div className="mt-5 rounded-xl bg-butter/15 p-4">
                      <strong className="text-xs">Creative direction</strong>
                      <p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-muted-foreground">
                        {post.visual}
                      </p>
                    </div>
                  </article>
                ))}
            </section>
          ) : (
            <div className="teacher-panel py-12 text-center">
              <CalendarDays size={30} className="mx-auto text-moss" />
              <h3 className="mt-4 font-display text-2xl">A week worth sharing.</h3>
              <p className="mx-auto mt-3 max-w-sm text-xs leading-6 text-muted-foreground">
                Save a profile, tell the assistant what you're working toward, and get a creative
                plan you can make your own.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
