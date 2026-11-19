import type { CSSProperties } from "react";
import {
  Crown,
  Diamond,
  Flame,
  Hexagon,
  Mountain,
  Orbit,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import type { CREDIT_RANKS } from "@/lib/competitive";

type Rank = (typeof CREDIT_RANKS)[number];
const symbols = {
  Unranked: Shield,
  Bronze: Mountain,
  Silver: Hexagon,
  Gold: Zap,
  Platinum: Orbit,
  Diamond,
  Elite: Sparkles,
  Champion: Flame,
  Master: Crown,
} as const;

export function RankBadge({
  rank,
  size = "small",
  decorative = false,
}: {
  rank: Rank;
  size?: "small" | "large";
  decorative?: boolean;
}) {
  const Symbol = symbols[rank.name];
  return (
    <span
      className={`rank-badge rank-badge--${size} rank-badge--${rank.name.toLowerCase()}`}
      style={{ "--rank-metal": rank.color } as CSSProperties}
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": `${rank.name} rank` })}
    >
      <span className="rank-badge-frame" />
      <span className="rank-badge-face">
        <Symbol aria-hidden="true" strokeWidth={size === "large" ? 1.65 : 2} />
      </span>
    </span>
  );
}
