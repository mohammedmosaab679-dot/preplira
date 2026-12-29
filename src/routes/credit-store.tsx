import { prefersReducedMotion } from "@/lib/site-settings";
import { NO_INDEX } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  BadgeCheck,
  Box,
  Crown,
  Gem,
  Gift,
  Snowflake,
  Sparkles,
  Star,
  TreePine,
  UserRound,
  PartyPopper,
} from "lucide-react";
import { winterActive, winterDaysLeft } from "@/lib/winter-update";
import { newYearActive, newYearDaysLeft } from "@/lib/new-year";
import { christmasActive } from "@/lib/christmas";
import { CrateOpening, REWARD_RARITY } from "@/components/CrateOpening";
import { ChristmasQuestion } from "@/components/ChristmasQuestion";
import "@/components/christmas.css";

const SKIP_KEY = "preplira:skip-crate-animation";
import { CreditToken } from "@/components/CreditToken";
import { PageShell } from "@/components/PageShell";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/hooks/use-auth";
import { useAccountRole } from "@/hooks/use-account-role";
import {
  creditStoreKey,
  drawStoreReward,
  resolveStoreReward,
  saveStoreAvatarColor,
  useCreditStore,
} from "@/hooks/use-credit-store";
import {
  AVATAR_COLORS,
  CRATES,
  REWARD_TIERS,
  WHEEL_REWARDS,
  rewardName,
  type AvatarColor,
  type StoreKind,
  type StoreReceipt,
  type SavedStoreReward,
  type StoreRewardAction,
} from "@/lib/credit-store";

export const Route = createFileRoute("/credit-store")({
  component: CreditStorePage,
  head: () => ({ meta: [{ title: "Credit Store & Daily Wheel | Preplira" }, NO_INDEX] }),
});

const marks = {
  common: Box,
  rare: Gem,
  epic: Sparkles,
  legendary: Star,
  master: Crown,
  winter: Snowflake,
  christmas: TreePine,
  newyear: PartyPopper,
};
type Crate = (typeof CRATES)[number];
const percent = new Intl.NumberFormat("en", { maximumFractionDigits: 4 });
const wheelColors = ["#f2c9a0", "#e8a598", "#ffd2c4", "#d98a8a", "#f6dfc4"];
const christmasWheelColors = ["#f6b3bd", "#b9e3c6", "#ffe39a", "#ffffff"];
/** Reward tiers a crate can actually give, with their odds. */
function crateTiers(crate: Crate) {
  return REWARD_TIERS.flatMap((tier, index) => {
    const odds: number | undefined = crate.odds[index];
    return odds === undefined ? [] : [{ ...tier, odds }];
  });
}
const wheelLabels: Record<string, string> = {
  avatar: "Avatar",
  color: "Color",
  credit10: "+10",
  credit20: "+20",
  credit50: "+50",
  credit100: "+100",
  credit200: "+200",
  boost2: "2×",
  pro5: "5%",
  pro10: "10%",
  pro25: "25%",
  credit300: "+300",
  credit500: "+500",
  credit1000: "+1000",
  rank: "Rank",
  boost3: "3×",
  pro50: "50%",
};

function CreditStorePage() {
  const { user } = useAuth();
  const { role } = useAccountRole(user);
  return (
    <div className="arcade-world">
      <div className="arcade-sparks" aria-hidden="true" />
      <Store
        key={user?.id ?? "guest"}
        userId={role === "student" ? user?.id : undefined}
        signedIn={Boolean(user)}
      />
    </div>
  );
}

function Store({ userId, signedIn }: { userId: string | undefined; signedIn: boolean }) {
  const queryClient = useQueryClient();
  const store = useCreditStore(userId);
  const { data: status, refetch } = store;
  const [selected, select] = useState<Crate | null>(null);
  const [busy, setBusy] = useState<StoreKind | "color" | "reward" | null>(null);
  const [error, setError] = useState("");
  const [rewardMessage, setRewardMessage] = useState("");
  const [receipt, setReceipt] = useState<StoreReceipt | null>(null);
  const [skipped, setSkipped] = useState(false);
  const [alwaysSkip, setAlwaysSkip] = useState(false);
  useEffect(() => {
    try {
      setAlwaysSkip(localStorage.getItem(SKIP_KEY) === "1");
    } catch {}
  }, []);
  const [spinning, setSpinning] = useState(false);
  const [wheelRotation, setWheelRotation] = useState<number>();
  const timer = useRef<number | undefined>(undefined);
  const pending = useRef<Partial<Record<StoreKind, string>>>({});
  const opening = useRef(false);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!status?.resetsAt) return;
    const wake = window.setTimeout(
      () => {
        setWheelRotation(undefined);
        void refetch();
      },
      Math.max(1000, Date.parse(status.resetsAt) - Date.now()),
    );
    return () => window.clearTimeout(wake);
  }, [status?.resetsAt, refetch]);

  useEffect(() => {
    if (!status?.boostUntil || status.boost <= 1) return;
    const wake = window.setTimeout(
      () => void refetch(),
      Math.max(1_000, Date.parse(status.boostUntil) - Date.now()),
    );
    return () => window.clearTimeout(wake);
  }, [status?.boostUntil, status?.boost, refetch]);

  async function collect(kind: StoreKind) {
    if (!userId || !status || opening.current) return;
    opening.current = true;
    setBusy(kind);
    setSkipped(false);
    setRewardMessage("");
    setError("");
    const storageKey = `preplira:credit-draw:${userId}:${kind}`;
    let requestId = pending.current[kind] ?? crypto.randomUUID();
    try {
      requestId = sessionStorage.getItem(storageKey) ?? requestId;
      sessionStorage.setItem(storageKey, requestId);
    } catch {}
    pending.current[kind] = requestId;
    if (kind === "wheel") setSpinning(true);
    try {
      const result = await drawStoreReward(kind, requestId);
      delete pending.current[kind];
      try {
        sessionStorage.removeItem(storageKey);
      } catch {}
      queryClient.setQueryData(creditStoreKey(userId), result.status);
      if (kind === "wheel") {
        const reducedMotion = prefersReducedMotion();
        const prizes = result.status.wheelRewards ?? WHEEL_REWARDS;
        const winner = prizes.findIndex(({ reward }) => reward === result.rolledReward);
        setWheelRotation(1440 + (360 - (Math.max(0, winner) + 0.5) * (360 / prizes.length)));
        if (!reducedMotion) {
          await new Promise<void>((resolve) => {
            timer.current = window.setTimeout(resolve, 1550);
          });
        }
      } else {
        setReceipt(result);
      }
    } catch (problem) {
      const failure = problem as { code?: string; message?: string };
      if (failure?.code === "P0001" || failure?.code === "42501") {
        delete pending.current[kind];
        try {
          sessionStorage.removeItem(storageKey);
        } catch {}
      }
      setError(failure?.message || "The reward could not be opened. Try again.");
    } finally {
      opening.current = false;
      setBusy(null);
      setSpinning(false);
    }
  }

  async function changeColor(color: AvatarColor) {
    if (!userId || !status || opening.current) return;
    opening.current = true;
    setBusy("color");
    setError("");
    try {
      await saveStoreAvatarColor(color);
      await refetch();
    } catch {
      setError("Your avatar color could not be saved.");
    } finally {
      opening.current = false;
      setBusy(null);
    }
  }

  async function manageReward(reward: SavedStoreReward, action: StoreRewardAction) {
    if (!userId || opening.current) return;
    opening.current = true;
    setBusy("reward");
    setRewardMessage("");
    setError("");
    try {
      const updated = await resolveStoreReward(reward.id, action);
      queryClient.setQueryData(creditStoreKey(userId), updated);
      const name = rewardName(reward.reward);
      if (action === "trade") {
        setRewardMessage(
          updated.creatorMode
            ? `${name} traded in test mode.`
            : `${name} traded for ${reward.tradeCredits} credits.`,
        );
      } else {
        setRewardMessage(action === "save" ? `${name} saved for later.` : `${name} activated.`);
      }
      if (receipt?.duplicate?.id === reward.id && selected) {
        select(null);
        setReceipt(null);
      }
    } catch (problem) {
      const failure = problem as { message?: string };
      setError(failure?.message || "The reward could not be updated. Try again.");
    } finally {
      opening.current = false;
      setBusy(null);
    }
  }

  let canRetry = Boolean(selected && pending.current[selected.id]);
  if (selected && userId && !canRetry && typeof window !== "undefined") {
    try {
      canRetry = Boolean(sessionStorage.getItem(`preplira:credit-draw:${userId}:${selected.id}`));
    } catch {}
  }
  // Once the wallet loads, the server decides (so nothing shows before migration 0024 is live).
  const christmas = status ? Boolean(status.christmasOpen) : christmasActive(Date.now());
  // Signed-out visitors see the free first crate too; signing in is all it takes.
  const freeChristmas = Boolean(christmas && (status ? status.christmasFree : true));
  const freeCrate = (crate: Crate) => crate.id === "christmas" && freeChristmas;
  const canOpen = Boolean(
    status &&
    selected &&
    (status.creatorMode || status.balance >= selected.cost || canRetry || freeCrate(selected)),
  );
  const cutscene = selected !== null && (busy === selected.id || receipt !== null);
  const duplicate = receipt?.duplicate;
  const receiptMessage = receipt
    ? duplicate
      ? `Duplicate reward. Trade it for ${duplicate.tradeCredits} credits or save it for later.`
      : `${rewardName(receipt.reward)} added to your account.`
    : "";
  const wheelResult = spinning ? null : status?.spin;
  const wheelPrizes = status?.wheelRewards ?? WHEEL_REWARDS;
  const wheelIndex = wheelPrizes.findIndex(({ reward }) => reward === wheelResult?.rolledReward);
  const wedgeAngle = 360 / wheelPrizes.length;
  const restingAngle = wheelIndex < 0 ? 0 : 360 - (wheelIndex + 0.5) * wedgeAngle;
  const wheelWeight = wheelPrizes.reduce((total, prize) => total + prize.weight, 0);
  const wheelGradient =
    "conic-gradient(" +
    wheelPrizes
      .map(
        (_, index) =>
          (christmas ? christmasWheelColors : wheelColors)[
            index % (christmas ? christmasWheelColors : wheelColors).length
          ] +
          " " +
          index * wedgeAngle +
          "deg " +
          (index + 1) * wedgeAngle +
          "deg",
      )
      .join(", ") +
    ")";

  return (
    <PageShell
      kicker="Competitive Practice"
      title="Credit Store"
      intro="Open crates with credits you’ve earned or try a free daily spin. Higher-tier crates offer better odds for stronger rewards."
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link to="/rewards" className="lab-button-secondary">
          Browse fixed-price rewards
        </Link>
        {status && (
          <div className="inline-flex items-center gap-2 font-semibold">
            <CreditToken />{" "}
            {status.creatorMode
              ? "Unlimited test credits"
              : `${status.balance.toLocaleString()} credits available`}
          </div>
        )}
        {!signedIn && (
          <Link to="/auth" search={{ returnTo: "/credit-store" }} className="lab-button">
            Sign in to play
          </Link>
        )}
      </div>
      {signedIn && !userId && (
        <p className="mb-4 text-sm text-muted-foreground">
          Store actions are available to student accounts.
        </p>
      )}
      {store.isError && (
        <p role="status" className="mb-5 rounded-xl bg-butter/15 p-4 text-sm">
          {["PGRST202", "42883"].includes((store.error as { code?: string })?.code ?? "")
            ? "Store preview. Wallet actions open when the database update goes live."
            : "The wallet could not load. Refresh the page to try again."}
        </p>
      )}
      {error && !selected && (
        <p className="mb-4 text-sm text-tomato" role="alert">
          {error}
        </p>
      )}
      {christmas && (
        <ChristmasQuestion userId={userId} signedIn={signedIn} onAnswered={() => void refetch()} />
      )}
      <section className={`credit-wheel-panel${christmas ? " is-christmas" : ""}`}>
        <div
          className="credit-wheel-wrap"
          aria-hidden="true"
          style={{ "--wheel-gradient": wheelGradient } as CSSProperties}
        >
          <div
            className={`credit-wheel ${wheelRotation !== undefined ? "is-turning" : ""}`}
            style={{ "--wheel-angle": `${wheelRotation ?? restingAngle}deg` } as CSSProperties}
          >
            {wheelPrizes.map(({ reward }, index) => {
              const angle = ((index + 0.5) * wedgeAngle * Math.PI) / 180;
              return (
                <span
                  key={reward}
                  className="credit-wheel-label"
                  style={{
                    left: 50 + 33 * Math.sin(angle) + "%",
                    top: 50 - 33 * Math.cos(angle) + "%",
                  }}
                >
                  {reward === "avatar" ? (
                    <UserRound size={17} />
                  ) : reward === "xmasframe" ? (
                    <TreePine size={17} />
                  ) : (
                    (wheelLabels[reward] ?? "•")
                  )}
                </span>
              );
            })}
          </div>
          <div className="credit-wheel-pointer" />
          <div className="credit-wheel-hub">
            <Gift size={22} />
          </div>
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold">
            {christmas ? "Christmas wheel" : "Daily wheel"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {christmas
              ? "One free spin each day with bigger Christmas prizes, including the Christmas frame. Until 26 December."
              : "One free spin each day. Resets at midnight Cairo time."}
          </p>
          {status && (
            <details className="mt-3 rounded-xl border border-line p-3 text-sm">
              <summary className="cursor-pointer font-semibold">
                {christmas ? "Christmas wheel" : "Daily wheel"} rewards and odds
              </summary>
              <dl className="mt-2 grid gap-1 sm:grid-cols-2 sm:gap-x-5">
                {wheelPrizes.map((prize) => (
                  <div className="flex justify-between gap-3" key={prize.reward}>
                    <dt>{rewardName(prize.reward)}</dt>
                    <dd className="tabular-nums">
                      {percent.format((100 * prize.weight) / wheelWeight)}%
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-muted-foreground">
                The percentages show each reward’s odds. All wheel segments are the same size.
              </p>
            </details>
          )}
          {wheelResult ? (
            <p className="mt-4 flex items-center gap-2 font-semibold text-moss" role="status">
              <BadgeCheck size={19} /> Today’s reward · {rewardName(wheelResult.reward)}
            </p>
          ) : (
            <button
              type="button"
              className="lab-button mt-4"
              disabled={!status || Boolean(busy)}
              onClick={() => void collect("wheel")}
            >
              {spinning ? "Spinning…" : "Free spin"}
            </button>
          )}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="crates-title">
        <h2 className="font-display text-3xl font-semibold" id="crates-title">
          Crates
        </h2>
        <div className="credit-crates mt-4">
          {CRATES.filter(
            (crate) =>
              (crate.id !== "winter" || winterActive(Date.now())) &&
              (crate.id !== "newyear" || newYearActive(Date.now())) &&
              (crate.id !== "christmas" || christmas),
          ).map((crate) => {
            const Icon = marks[crate.id];
            return (
              <article
                className={`credit-crate credit-crate--${crate.id}${freeCrate(crate) ? " is-free" : ""}`}
                key={crate.id}
              >
                {(crate.id === "winter" || crate.id === "christmas" || crate.id === "newyear") && (
                  <span className="credit-crate-ribbon">
                    {freeCrate(crate)
                      ? "First one free"
                      : `Limited · ${crate.id === "newyear" ? newYearDaysLeft(Date.now()) : winterDaysLeft(Date.now())} days left`}
                  </span>
                )}
                <div className="credit-crate-mark">
                  <Icon size={31} aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold">{crate.name} crate</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold">
                  <CreditToken className="size-5" />
                  {freeCrate(crate) ? (
                    <>
                      <s className="font-normal opacity-70">{crate.cost.toLocaleString()}</s> Free
                      for your first one
                    </>
                  ) : (
                    `${crate.cost.toLocaleString()} credits`
                  )}
                </p>
                <dl className="mt-3 space-y-1 text-sm">
                  {crateTiers(crate).map(({ name, odds }) => (
                    <div key={name} className="flex justify-between gap-2">
                      <dt>{name}</dt>
                      <dd>{percent.format(odds / 100)}%</dd>
                    </div>
                  ))}
                </dl>
                <button
                  type="button"
                  className="lab-button-secondary mt-4 w-full"
                  onClick={() => {
                    setReceipt(null);
                    setError("");
                    select(crate);
                  }}
                >
                  View {crate.name.toLowerCase()} crate
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {status?.savedRewards !== undefined && (
        <section className="teacher-panel mt-8" aria-labelledby="saved-store-rewards">
          <h2 id="saved-store-rewards" className="font-display text-2xl">
            Saved rewards
          </h2>
          <p role="status" className={rewardMessage ? "mt-2 text-sm" : "sr-only"}>
            {rewardMessage}
          </p>
          {status.savedRewards.length ? (
            <ul className="mt-3 grid gap-3">
              {status.savedRewards.map((reward) => {
                const useBlocked = reward.reward.startsWith("boost")
                  ? status.boost > 1 && Date.parse(status.boostUntil ?? "") > Date.now()
                  : (status.effectiveDiscount ?? status.discount) >= Number(reward.reward.slice(3));
                return (
                  <li
                    key={reward.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-3"
                  >
                    <div>
                      <p className="font-semibold">{rewardName(reward.reward)}</p>
                      <p className="text-sm text-muted-foreground">
                        {REWARD_TIERS[reward.tier]?.name} reward
                        {useBlocked &&
                          (reward.reward.startsWith("boost")
                            ? " · Use once your current boost ends"
                            : " · You already have this discount or a better one")}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="lab-button-secondary"
                        disabled={Boolean(busy)}
                        onClick={() => void manageReward(reward, "trade")}
                      >
                        Trade for {reward.tradeCredits} credits
                      </button>
                      <button
                        type="button"
                        className="lab-button"
                        disabled={Boolean(busy) || useBlocked}
                        onClick={() => void manageReward(reward, "use")}
                      >
                        Activate
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              Duplicate discounts and boosts you keep will appear here.
            </p>
          )}
        </section>
      )}

      <section className="teacher-panel mt-8" aria-labelledby="store-inventory-title">
        <h2 id="store-inventory-title" className="font-display text-2xl">
          Your upgrades
        </h2>
        <div className="mt-3 flex items-center gap-3">
          <span
            className={`credit-store-avatar ${status?.avatar ? "is-upgraded" : ""}`}
            style={{ "--avatar-color": AVATAR_COLORS[status?.color ?? "mint"] } as CSSProperties}
          >
            <UserRound size={23} aria-hidden="true" />
          </span>
          <span className="text-sm">
            {status?.avatar ? "Circuit avatar equipped" : "Standard avatar"}
          </span>
        </div>
        {status?.colorUnlocked && (
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Avatar color">
            {(Object.keys(AVATAR_COLORS) as AvatarColor[]).map((color) => (
              <button
                key={color}
                type="button"
                className="credit-store-color"
                aria-pressed={status.color === color}
                style={{ "--avatar-color": AVATAR_COLORS[color] } as CSSProperties}
                disabled={Boolean(busy)}
                onClick={() => void changeColor(color)}
              >
                {color}
              </button>
            ))}
          </div>
        )}
        <ul className="mt-4 grid gap-2 text-sm text-muted-foreground">
          {status?.discount ? (
            <li>{status.discount}% off Pro unlocked for when checkout opens.</li>
          ) : null}
          {status?.rankUpgrade && <li>One rank upgrade active.</li>}
          {status && status.boost > 1 && status.boostUntil && (
            <li>
              {status.boost}× practice credits through{" "}
              {new Date(status.boostUntil).toLocaleString("en-GB", { timeZone: "Africa/Cairo" })}{" "}
              Cairo time.
            </li>
          )}
          {!status?.discount && !status?.rankUpgrade && !(status && status.boost > 1) && (
            <li>Earn upgrades from the wheel and crates.</li>
          )}
        </ul>
      </section>

      {selected && (
        <Dialog
          open
          onOpenChange={(open) => {
            if (!open && !busy) select(null);
          }}
        >
          <DialogContent
            layout={cutscene ? "viewport" : "popup"}
            className={`arcade-palette credit-crate-dialog credit-crate--${selected.id} ${cutscene ? "" : "max-h-[90dvh] overflow-auto"}`}
            data-cutscene={cutscene ? "" : undefined}
            data-prize-tier={receipt?.tier}
            data-skip={receipt && (skipped || alwaysSkip) ? "" : undefined}
            onEscapeKeyDown={(event) => {
              if (busy) event.preventDefault();
            }}
          >
            <DialogTitle className={cutscene ? "sr-only" : "font-display text-2xl"}>
              {selected.name} crate
            </DialogTitle>
            <DialogDescription className={cutscene ? "sr-only" : undefined}>
              {receipt
                ? receiptMessage
                : busy
                  ? "Opening your crate…"
                  : status?.creatorMode
                    ? "Open with your Creator test credits."
                    : freeCrate(selected)
                      ? "Your first Christmas crate is free. After that, each one costs 4,750 credits."
                      : `Opening costs ${selected.cost.toLocaleString()} credits.`}
            </DialogDescription>
            <CrateOpening opening={busy === selected.id} receipt={receipt} />
            {receipt && !skipped && !alwaysSkip && (
              <button type="button" className="credit-crate-skip" onClick={() => setSkipped(true)}>
                Skip
              </button>
            )}
            <p className="sr-only" role="status">
              {receipt ? receiptMessage : cutscene ? "Opening your crate…" : ""}
            </p>
            {receipt ? (
              <div className="credit-crate-result text-center">
                <p className="font-display text-2xl font-bold">{rewardName(receipt.reward)}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  <span style={{ color: REWARD_RARITY[receipt.tier]?.color }}>
                    {REWARD_RARITY[receipt.tier]?.name}
                  </span>
                  {REWARD_RARITY[receipt.tier]?.name !== REWARD_TIERS[receipt.tier]?.name &&
                    ` · ${REWARD_TIERS[receipt.tier]?.name} reward`}
                </p>
                {duplicate ? (
                  <>
                    <p className="mt-2 text-sm text-muted-foreground">
                      You already have this reward or a better one.
                    </p>
                    {error && (
                      <p role="alert" className="mt-2 text-sm text-tomato">
                        {error}
                      </p>
                    )}
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <button
                        type="button"
                        className="lab-button-secondary"
                        disabled={Boolean(busy)}
                        onClick={() => void manageReward(duplicate, "save")}
                      >
                        Save for later
                      </button>
                      <button
                        type="button"
                        className="lab-button"
                        disabled={Boolean(busy)}
                        onClick={() => void manageReward(duplicate, "trade")}
                      >
                        Trade for {duplicate.tradeCredits} credits
                      </button>
                    </div>
                  </>
                ) : (
                  <button type="button" className="lab-button mt-4" onClick={() => select(null)}>
                    Done
                  </button>
                )}
              </div>
            ) : !cutscene ? (
              <>
                {!busy && (
                  <details className="rounded-xl border border-line p-3 text-sm">
                    <summary className="cursor-pointer font-semibold">
                      Rewards and individual odds
                    </summary>
                    <ul className="mt-3 space-y-3">
                      {crateTiers(selected).map(({ name, rewards, odds }) => (
                        <li key={name}>
                          <strong>{name}</strong>
                          <ul className="mt-1 space-y-1">
                            {Object.values(rewards).map((label) => (
                              <li className="flex justify-between gap-2" key={label}>
                                <span>{label}</span>
                                <span>
                                  {percent.format(odds / 100 / Object.keys(rewards).length)}%
                                </span>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs text-muted-foreground">
                      Duplicate discounts and credit multipliers can be traded for credits or saved
                      for later. Practice boosts keep the rolling daily practice cap.
                    </p>
                  </details>
                )}
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={alwaysSkip}
                    onChange={(event) => {
                      const next = event.target.checked;
                      setAlwaysSkip(next);
                      try {
                        localStorage.setItem(SKIP_KEY, next ? "1" : "0");
                      } catch {}
                    }}
                  />
                  Always skip the opening animation
                </label>
                {error && (
                  <p role="alert" className="text-sm text-tomato">
                    {error}
                  </p>
                )}
                {!signedIn ? (
                  <Link to="/auth" search={{ returnTo: "/credit-store" }} className="lab-button">
                    Sign in to open
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="lab-button"
                    disabled={Boolean(busy) || !canOpen}
                    onClick={() => void collect(selected.id)}
                  >
                    {busy
                      ? "Opening…"
                      : status && !canOpen
                        ? "Not enough credits"
                        : freeCrate(selected)
                          ? "Open free crate"
                          : "Open crate"}
                  </button>
                )}
              </>
            ) : null}
          </DialogContent>
        </Dialog>
      )}
    </PageShell>
  );
}
