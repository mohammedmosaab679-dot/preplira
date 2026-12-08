import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { BadgePercent, Medal, TreePine, UserRound, Zap } from "lucide-react";
import { CreditToken } from "@/components/CreditToken";
import type { StoreReceipt } from "@/lib/credit-store";
import "./crate-opening.css";

/** Reveal colors and lock counts in reward tier order. */
export const REWARD_RARITY = [
  { name: "Basic", color: "#c4cad6", locks: 1 },
  { name: "Rare", color: "#4fa3ff", locks: 2 },
  { name: "Epic", color: "#b26bff", locks: 3 },
  { name: "Legendary", color: "#ff63bf", locks: 3 },
  { name: "Master", color: "#ffc93c", locks: 4 },
  { name: "Christmas", color: "#ff4d5e", locks: 4 },
] as const;

// Each lock unlocks in turn between 12% and 38% of the opening; the lid follows.
const LOCK_SPACING = { 1: 0, 2: 34, 3: 30, 4: 27 } as const;
const PAN_PER_PIXEL = 3.6;
const CAMERA_START_SCALE = 0.92;
const CAMERA_LOCK_SCALE = 2.55;
function lockPlan(count: 1 | 2 | 3 | 4) {
  return Array.from({ length: count }, (_, index) => {
    const x = (index - (count - 1) / 2) * LOCK_SPACING[count];
    return { x, at: 0.12 + ((index + 1) * 0.26) / count };
  });
}

const sparks = Array.from({ length: 18 }, (_, index) => {
  const angle = (index * Math.PI * 2) / 18;
  const radius = index % 2 ? 110 : 160;
  return {
    "--spark-x": `${Math.round(Math.cos(angle) * radius)}px`,
    "--spark-y": `${Math.round(Math.sin(angle) * radius * 0.7)}px`,
    "--spark-delay": `${(index % 4) * 25}ms`,
    "--spark-angle": `${index * 40}deg`,
  } as CSSProperties;
});

export function CrateOpening({
  opening,
  receipt,
}: {
  opening: boolean;
  receipt: StoreReceipt | null;
}) {
  const reward = receipt?.reward;
  const rarity = receipt ? (REWARD_RARITY[receipt.tier] ?? REWARD_RARITY[0]) : null;
  const locks = lockPlan(rarity?.locks ?? 1);
  const RewardIcon = reward?.startsWith("pro")
    ? BadgePercent
    : reward?.startsWith("boost")
      ? Zap
      : reward === "rank"
        ? Medal
        : reward === "xmasframe"
          ? TreePine
          : UserRound;
  const stageRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  // Aim the camera at each lock's real on-screen position when the opening starts.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const camera = cameraRef.current;
    if (!receipt || !stage || !camera) return;
    const box = camera.getBoundingClientRect();
    const originX = box.left + box.width / 2;
    stage.querySelectorAll<HTMLElement>(".crate-vault-lock").forEach((lock, index) => {
      const rect = lock.getBoundingClientRect();
      const offset = (rect.left + rect.width / 2 - originX) / CAMERA_START_SCALE;
      stage.style.setProperty(`--pan-${index + 1}`, `${-offset * CAMERA_LOCK_SCALE}px`);
    });
  }, [receipt]);
  const panVars = Object.fromEntries(
    locks.map((lock, index) => [`--pan-${index + 1}`, `${-lock.x * PAN_PER_PIXEL}px`]),
  );

  return (
    <div
      ref={stageRef}
      className="crate-stage"
      aria-hidden="true"
      data-phase={receipt ? "open" : opening ? "charging" : "sealed"}
      data-rarity={rarity?.name.toLowerCase()}
      data-locks={locks.length}
      style={{ ...(rarity ? { "--prize-light": rarity.color } : {}), ...panVars } as CSSProperties}
    >
      <div className="crate-stage-floor" />
      <div className="crate-stage-rays" />
      <div className="crate-stage-beam" />
      <div className="crate-stage-wave" />
      <div className="crate-stage-halo" />
      <div className="crate-stage-center" ref={cameraRef}>
        <div className="crate-vault">
          <div className="crate-vault-base crate-vault-face" />
          <div className="crate-vault-mouth crate-vault-face" />
          <div className="crate-vault-back crate-vault-face" />
          <div className="crate-vault-side crate-vault-side--left crate-vault-face" />
          <div className="crate-vault-side crate-vault-side--right crate-vault-face" />
          <div className="crate-vault-front crate-vault-face">
            <div className="crate-vault-locks">
              {locks.map((lock, index) => (
                <div
                  className="crate-vault-lockset"
                  key={index}
                  style={{ "--lock-at": lock.at } as CSSProperties}
                >
                  <span className="crate-vault-shackle" />
                  <div className="crate-vault-lock">
                    <CreditToken className={locks.length > 2 ? "size-5" : "size-7"} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="crate-vault-lid">
            <div className="crate-vault-top crate-vault-face" />
            <div className="crate-vault-inner-lid crate-vault-face" />
            <div className="crate-vault-rim crate-vault-face" />
          </div>
        </div>
      </div>
      {receipt && (
        <>
          <div className="crate-stage-flash" />
          <div className="crate-stage-sparks">
            {sparks.map((spark, index) => (
              <span key={index} style={spark} />
            ))}
          </div>
          <div className="crate-stage-prize">
            {reward?.startsWith("credit") ? (
              <CreditToken className="size-9" />
            ) : (
              <RewardIcon size={32} />
            )}
          </div>
          <div className="crate-stage-rarity">{rarity?.name}</div>
        </>
      )}
    </div>
  );
}
