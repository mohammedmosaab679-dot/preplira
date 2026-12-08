import { CreditRules } from "./CreditRules";
import { CreditToken } from "./CreditToken";
import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ArrowRight, Check, Download, Gift, LockKeyhole } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { creditStoreKey, useCreditStore } from "@/hooks/use-credit-store";
import { useAccountRole } from "@/hooks/use-account-role";
import { useAuth } from "@/hooks/use-auth";
import { supabase, isSupabaseConfigured } from "@/integrations/supabase/client";
import { REWARDS, type Reward } from "@/lib/rewards";
import { creditRank, nextCreditRank } from "@/lib/competitive";
import { CreditDiscountNotice } from "./CreditDiscountNotice";
import { RankBadge } from "./RankBadge";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";
const db = () => supabase as unknown as SupabaseClient;
export function RewardsSection() {
  const { user } = useAuth();
  const userId = user?.id;
  const queryClient = useQueryClient();
  const { role } = useAccountRole(user);
  const store = useCreditStore(role === "student" ? userId : undefined).data;
  const promoted = store?.rankUpgrade;
  const creatorMode = store?.creatorMode === true;
  const [wallet, setWallet] = useState(0),
    [earned, setEarned] = useState(0),
    [owned, setOwned] = useState<string[]>([]),
    [catalog, setCatalog] = useState<Reward[]>(REWARDS),
    [frame, setFrame] = useState<string | null>(null);
  const [loading, setLoading] = useState(false),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState(""),
    [selected, setSelected] = useState<Reward | null>(null),
    [content, setContent] = useState<string | null>(null);
  const refresh = useCallback(async () => {
    if (!userId || !isSupabaseConfigured()) {
      setWallet(0);
      setEarned(0);
      setOwned([]);
      return;
    }
    setLoading(true);
    try {
      const [profile, redemptions, rewards] = await Promise.all([
        db()
          .from("profiles")
          .select("credits,lifetime_credits,profile_frame")
          .eq("id", userId)
          .single(),
        db().from("reward_redemptions").select("reward_key").eq("user_id", userId),
        db().from("credit_rewards").select("key,name,cost,description,kind").order("cost"),
      ]);
      if (profile.error || redemptions.error || rewards.error)
        throw new Error("Could not load rewards");
      setWallet(profile.data.credits);
      setEarned(profile.data.lifetime_credits);
      setFrame(profile.data.profile_frame);
      const ownedKeys = redemptions.data.map((row) => row.reward_key);
      setOwned(ownedKeys);
      setCatalog(
        // The Christmas frame is won, not bought: it shows here only once a student has it.
        rewards.data
          .filter((row) => row.key !== "christmas-frame" || ownedKeys.includes(row.key))
          .map((row) => ({
          ...row,
          icon: REWARDS.find((reward) => reward.key === row.key)?.icon ?? "🎁",
        })) as Reward[],
      );
    } catch {
      setNotice("Your rewards could not load. Please check the database connection or refresh.");
    } finally {
      setLoading(false);
    }
  }, [userId]);
  useEffect(() => {
    void refresh();
  }, [refresh]);
  async function open(reward: Reward) {
    setSelected(reward);
    setContent(null);
    setNotice("");
    if (owned.includes(reward.key)) {
      setBusy(true);
      try {
        const result = await db().rpc("open_credit_reward", { _key: reward.key });
        if (result.error) throw result.error;
        setContent(result.data as string);
      } catch {
        setNotice("Could not open this reward. Please try again.");
      } finally {
        setBusy(false);
      }
    }
  }
  async function redeem() {
    if (!selected) return;
    setBusy(true);
    setNotice("");
    try {
      const result = await db().rpc("redeem_credit_reward", { _key: selected.key });
      if (result.error) throw result.error;
      if (userId) void queryClient.invalidateQueries({ queryKey: creditStoreKey(userId) });
      await refresh();
      const opened = await db().rpc("open_credit_reward", { _key: selected.key });
      if (opened.error) throw opened.error;
      setContent(opened.data as string);
      setNotice("Reward redeemed. It's saved to your account, and your rank stays the same.");
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "The reward could not be redeemed.");
    } finally {
      setBusy(false);
    }
  }
  function download() {
    if (!selected || !content) return;
    const url = URL.createObjectURL(new Blob([content], { type: "text/markdown;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${selected.key}.md`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const rank = creditRank(earned, promoted),
    next = nextCreditRank(earned, promoted);
  return (
    <section id="rewards">
      <Link to="/credit-store" className="lab-button-secondary mb-5">
        <Gift size={16} /> Credit Store & daily wheel
      </Link>
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="lab-eyebrow text-moss">Good practice deserves something useful</span>
          <h2 className="mt-3 font-display text-3xl">The reward shelf.</h2>
        </div>
        <Gift size={28} className="shrink-0 text-moss" />
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
        Redeem original study packs and profile extras with your saved credits. Every reward costs
        at least 1,000 credits, and each can be redeemed once.
      </p>
      <CreditDiscountNotice earned={earned} showProgress />
      <div className="my-6 grid gap-4 md:grid-cols-3">
        {[
          [
            "Spendable balance",
            creatorMode ? "Unlimited" : wallet.toLocaleString(),
            "Use these credits to redeem rewards.",
          ],
          ["Lifetime earned", earned.toLocaleString(), "Your rank and discount use this total."],
          [
            rank.name,
            next ? `${Math.max(0, next.min - earned)} to ${next.name}` : "Top rank reached",
            "Your rank never drops when you redeem.",
          ],
        ].map(([label, value, body]) => (
          <div key={label} className="teacher-panel">
            <span className="text-xs text-muted-foreground">{label}</span>
            <strong className="mt-3 flex items-center gap-2 font-display text-3xl">
              {label === rank.name ? <RankBadge rank={rank} decorative /> : <CreditToken />}
              {value}
            </strong>
            <p className="mt-2 text-[11px] leading-6 text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>
      {!user && (
        <p className="mb-5 rounded-xl bg-butter/15 p-4 text-sm">
          <Link to="/auth" search={{ returnTo: "/rewards" }} className="font-semibold underline">
            Sign in
          </Link>{" "}
          with a student account to save real credits and redeem rewards. Guest practice balances
          cannot be redeemed.
        </p>
      )}
      {notice && !selected && (
        <p role="status" className="mb-5 rounded-xl bg-butter/15 p-4 text-sm">
          {notice}
        </p>
      )}
      {loading && <p className="mb-4 text-xs">Checking your wallet and rewards…</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {catalog.map((reward) => {
          const redeemed = owned.includes(reward.key);
          return (
            <article
              key={reward.key}
              className={`teacher-panel relative overflow-hidden ${redeemed ? "border-moss/40 bg-moss/5" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{reward.icon}</span>
                <span className="rounded-full bg-butter/20 px-3 py-2 font-mono text-[10px]">
                  {redeemed ? "REDEEMED" : `${reward.cost.toLocaleString()} CR`}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl">{reward.name}</h3>
              <p className="mt-3 min-h-16 text-xs leading-6 text-muted-foreground">
                {reward.description}
              </p>
              <button
                disabled={
                  loading || busy || !user || (!redeemed && !creatorMode && wallet < reward.cost)
                }
                className="lab-button-secondary mt-5 w-full justify-center disabled:opacity-40"
                onClick={() => void open(reward)}
              >
                {redeemed ? (
                  <>
                    <Check size={14} />
                    Open reward
                  </>
                ) : creatorMode || wallet >= reward.cost ? (
                  <>
                    <Gift size={14} />
                    Review redemption
                  </>
                ) : (
                  <>
                    <LockKeyhole size={13} />
                    {Math.max(0, reward.cost - wallet).toLocaleString()} more credits
                  </>
                )}
              </button>
            </article>
          );
        })}
      </div>
      <p className="mt-5 text-[11px] leading-6 text-muted-foreground">
        Correct practice and competitive answers earn verified credits, with a shared 100-credit
        rolling daily cap. Rewards are digital items created for Preplira. No cash value or official
        score guarantee.
      </p>
      <CreditRules />
      <Link className="lab-button" to="/competitive">
        Earn credits in the arena
        <ArrowRight size={15} />
      </Link>
      {selected && (
        <Dialog
          open
          onOpenChange={(open) => {
            if (!open && !busy) {
              setSelected(null);
              setContent(null);
              setNotice("");
            }
          }}
        >
          <DialogContent className="max-h-[85dvh] overflow-auto border-line bg-paper sm:max-w-2xl">
            <DialogTitle className="font-display text-2xl">{selected.name}</DialogTitle>
            <DialogDescription>
              {content
                ? "Your redeemed reward is saved to your account."
                : creatorMode
                  ? "Redeem this reward with your Creator test credits."
                  : `Redeem this reward for ${selected.cost.toLocaleString()} credits. Your rank and lifetime total stay unchanged.`}
            </DialogDescription>
            {content ? (
              <>
                <pre className="whitespace-pre-wrap rounded-xl border border-line p-5 font-body text-sm leading-7">
                  {content}
                </pre>
                {selected.kind === "frame" ? (
                  <button
                    disabled={busy}
                    className="lab-button justify-center"
                    onClick={async () => {
                      setBusy(true);
                      try {
                        const result = await db().rpc("equip_credit_frame", { _key: selected.key });
                        if (result.error) throw result.error;
                        setFrame(selected.key);
                        setNotice("Your frame is equipped on the leaderboard.");
                      } catch {
                        setNotice("The frame could not be equipped.");
                      } finally {
                        setBusy(false);
                      }
                    }}
                  >
                    {frame === selected.key ? "Frame equipped" : "Equip profile frame"}
                    <Check size={14} />
                  </button>
                ) : (
                  <button className="lab-button justify-center" onClick={download}>
                    <Download size={14} />
                    Download my study pack
                  </button>
                )}
              </>
            ) : (
              <div className="rounded-xl bg-butter/15 p-5">
                <p className="text-sm leading-7">{selected.description}</p>
                <p className="mt-3 text-xs">
                  {creatorMode
                    ? "Unlimited test credits"
                    : `Balance after redemption: ${Math.max(0, wallet - selected.cost).toLocaleString()} credits`}
                </p>
                <button
                  disabled={busy || (!creatorMode && wallet < selected.cost)}
                  className="lab-button mt-4 w-full justify-center disabled:opacity-40"
                  onClick={() => void redeem()}
                >
                  {busy
                    ? "Redeeming…"
                    : creatorMode
                      ? "Redeem reward"
                      : `Redeem for ${selected.cost.toLocaleString()} credits`}
                  <Gift size={15} />
                </button>
              </div>
            )}
            {notice && (
              <p role="status" className="rounded-lg bg-moss/10 p-3 text-xs leading-6">
                {notice}
              </p>
            )}
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
