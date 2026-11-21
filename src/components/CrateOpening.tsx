import type { CSSProperties } from "react";
import { BadgePercent, Medal, UserRound, Zap } from "lucide-react";
import { CreditToken } from "@/components/CreditToken";
import type { StoreReceipt } from "@/lib/credit-store";
import "./crate-opening.css";

const tierColors = ["#b7f1dd", "#a8dbff", "#d3acff", "#ff9fac", "#ffe09a"];
const sparks = Array.from({ length: 14 }, (_, index) => {
  const angle = (index * Math.PI * 2) / 14;
  const radius = index % 2 ? 102 : 140;
  return {
    "--spark-x": `${Math.round(Math.cos(angle) * radius)}px`,
    "--spark-y": `${Math.round(Math.sin(angle) * radius * 0.7)}px`,
    "--spark-delay": `${(index % 4) * 25}ms`,
    "--spark-angle": `${index * 45}deg`,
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
  const RewardIcon = reward?.startsWith("pro")
    ? BadgePercent
    : reward?.startsWith("boost")
      ? Zap
      : reward === "rank"
        ? Medal
        : UserRound;

  return (
    <div
      className="crate-stage"
      aria-hidden="true"
      data-phase={receipt ? "open" : opening ? "charging" : "sealed"}
      style={receipt ? ({ "--prize-light": tierColors[receipt.tier] } as CSSProperties) : undefined}
    >
      <div className="crate-stage-floor" />
      <div className="crate-stage-beam" />
      <div className="crate-stage-wave" />
      <div className="crate-stage-halo" />
      <div className="crate-stage-center">
        <div className="crate-vault">
          <div className="crate-vault-base crate-vault-face" />
          <div className="crate-vault-mouth crate-vault-face" />
          <div className="crate-vault-back crate-vault-face" />
          <div className="crate-vault-side crate-vault-side--left crate-vault-face" />
          <div className="crate-vault-side crate-vault-side--right crate-vault-face" />
          <div className="crate-vault-front crate-vault-face">
            <div className="crate-vault-lock">
              <CreditToken className="size-7" />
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
        </>
      )}
    </div>
  );
}
