export const CRATES = [
  { id: "common", name: "Common", cost: 250, odds: [7000, 2400, 500, 90, 10] },
  { id: "rare", name: "Rare", cost: 500, odds: [4800, 3600, 1300, 275, 25] },
  { id: "epic", name: "Epic", cost: 1000, odds: [2500, 4000, 2600, 750, 150] },
  { id: "legendary", name: "Legendary", cost: 2000, odds: [1800, 3200, 3600, 1140, 260] },
  { id: "master", name: "Master", cost: 3000, odds: [1000, 2500, 4300, 1700, 500] },
  // Winter update only (see winter-update.ts); the server refuses it outside the window.
  { id: "winter", name: "Winter", cost: 3000, odds: [600, 2400, 4000, 2300, 700] },
  // New Year update only (see new-year.ts): the Winter crate's odds; the server refuses it outside the window.
  { id: "newyear", name: "New Year", cost: 3000, odds: [600, 2400, 4000, 2300, 700] },
  // Christmas only (see christmas.ts): the best odds, and each student's first one is free.
  { id: "christmas", name: "Christmas", cost: 4750, odds: [0, 1000, 3800, 3200, 1400, 600] },
] as const;

export const REWARD_TIERS = [
  {
    name: "Basic",
    rewards: { avatar: "Avatar upgrade", credit10: "+10 credits", credit20: "+20 credits" },
  },
  {
    name: "Mid",
    rewards: { credit50: "+50 credits", color: "Custom avatar color", pro5: "5% off Pro" },
  },
  {
    name: "Great",
    rewards: { credit100: "+100 credits", credit200: "+200 credits", pro10: "10% off Pro" },
  },
  {
    name: "Legendary",
    rewards: {
      boost2: "2× practice credits for 24 hours",
      credit300: "+300 credits",
      rank: "One rank upgrade",
      pro25: "25% off Pro",
    },
  },
  {
    name: "Jackpot",
    rewards: {
      credit500: "+500 credits",
      pro50: "50% off Pro",
      boost3: "3× practice credits for 24 hours",
      boost4: "4× practice credits for 24 hours",
    },
  },
  {
    // Only in the Christmas crate and the Christmas wheel.
    name: "Christmas",
    rewards: { xmasframe: "Christmas frame", credit1000: "+1000 credits" },
  },
] as const;

export type WheelPrize = { reward: string; weight: number };
export const WHEEL_REWARDS: readonly WheelPrize[] = [
  { reward: "avatar", weight: 1 },
  { reward: "credit10", weight: 1 },
  { reward: "credit20", weight: 1 },
];
export const AVATAR_COLORS = {
  mint: "#77d9b5",
  lavender: "#c3a8f4",
  amber: "#f3ca79",
  rose: "#f1a8b9",
  blue: "#9acafa",
} as const;
export type AvatarColor = keyof typeof AVATAR_COLORS;
export type StoreKind = (typeof CRATES)[number]["id"] | "wheel";
export type SavedStoreReward = { id: string; reward: string; tier: number; tradeCredits: number };
export type StoreRewardAction = "save" | "trade" | "use";
export type StoreReceipt = {
  kind: StoreKind;
  reward: string;
  tier: number;
  rolledReward: string;
  duplicate?: SavedStoreReward | null;
};
export type StoreStatus = {
  balance: number;
  creatorMode?: boolean;
  avatar: boolean;
  colorUnlocked: boolean;
  color: AvatarColor;
  discount: number;
  effectiveDiscount?: number;
  savedRewards?: SavedStoreReward[];
  rankUpgrade: boolean;
  boost: number;
  boostUntil: string | null;
  resetsAt: string;
  wheelRewards?: WheelPrize[];
  spin: StoreReceipt | null;
  christmasOpen?: boolean;
  christmasFree?: boolean;
  christmasFrame?: boolean;
};

export function rewardName(key: string) {
  for (const tier of REWARD_TIERS) {
    const name = (tier.rewards as Record<string, string>)[key];
    if (name) return name;
  }
  return "Reward";
}
