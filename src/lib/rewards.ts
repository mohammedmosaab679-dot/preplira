export const CREDITS_PER_CORRECT = 1;
export type Reward = {
  key: string;
  name: string;
  cost: number;
  description: string;
  icon: string;
  kind?: "pack" | "frame";
};
export const REWARDS: Reward[] = [
  {
    key: "grammar-rescue",
    name: "Grammar Rescue Kit",
    cost: 1000,
    description: "A printable original grammar reference, error checklist, and worked examples.",
    icon: "✒️",
    kind: "pack",
  },
  {
    key: "math-field-guide",
    name: "Math Formula Field Guide",
    cost: 1200,
    description: "An original formula sheet, Desmos workflow, and common-error checks.",
    icon: "📐",
    kind: "pack",
  },
  {
    key: "seven-day-sprint",
    name: "7-Day Sprint Planner",
    cost: 1500,
    description: "A printable week of targeted practice, timed work, and error review.",
    icon: "🗓️",
    kind: "pack",
  },
  {
    key: "exam-day-kit",
    name: "Exam-Day Toolkit",
    cost: 2000,
    description: "A focus routine, timing checklist, and printable scratch-work template.",
    icon: "🎒",
    kind: "pack",
  },
  {
    key: "champion-frame",
    name: "Champion Profile Frame",
    cost: 2500,
    description: "Equip a gold champion frame around your avatar on the credit leaderboard.",
    icon: "👑",
    kind: "frame",
  },
  {
    key: "thirty-day-builder",
    name: "30-Day Score Builder",
    cost: 3000,
    description: "A printable four-week study system with review and accountability trackers.",
    icon: "🚀",
    kind: "pack",
  },
];
