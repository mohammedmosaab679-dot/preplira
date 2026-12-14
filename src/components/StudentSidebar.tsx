import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarDays,
  LayoutDashboard,
  RotateCcw,
  Users,
  Download,
  FileText,
  ListFilter,
  PencilRuler,
  Swords,
  Trophy,
  Gift,
} from "lucide-react";
import { BrandMark } from "./BrandMark";

const SECTIONS = [
  { value: "overview", label: "Overview", icon: LayoutDashboard, note: "Your next useful step" },
  { value: "plan", label: "Study plan", icon: CalendarDays, note: "A rhythm you can keep" },
  { value: "revision", label: "Mistakes & recall", icon: RotateCcw, note: "Make the method stick" },
  {
    value: "progress",
    label: "Progress & backup",
    icon: Download,
    note: "Your record, in your hands",
  },
] as const;

/** The same shortcuts as before, sorted into a few small groups so the list is easy to scan. */
const GROUPS = [
  {
    title: "Practice",
    links: [
      { to: "/practice", label: "Daily practice", icon: PencilRuler },
      { to: "/question-bank", label: "Question bank", icon: ListFilter },
      { to: "/mock-exam", label: "Exam simulator", icon: FileText },
      { to: "/real-exams", label: "Practice exams & papers", icon: FileText },
    ],
  },
  {
    title: "Learn",
    links: [
      { to: "/learn", label: "Learning library", icon: BookOpen },
      { to: "/english", label: "English Hub", icon: BookOpen },
      { to: "/math", label: "Math Hub", icon: PencilRuler },
      { to: "/december-outlook", label: "Free December outlook", icon: BookOpen },
    ],
  },
  {
    title: "Community",
    links: [
      { to: "/student", label: "Student Hub", icon: Users },
      { to: "/competitive", label: "Competitive practice", icon: Swords },
      { to: "/tournaments", label: "Tournaments", icon: Trophy },
      { to: "/ranks", label: "Global rankings", icon: Trophy },
    ],
  },
  {
    title: "Rewards",
    links: [
      { to: "/rewards", label: "Redeem rewards", icon: Gift },
      { to: "/credit-store", label: "Credit Store", icon: Gift },
    ],
  },
] as const;

export function StudentSidebar({ active }: { active: string }) {
  return (
    <aside className="lab-student-sidebar">
      <div className="lab-sidebar-heading">
        <BrandMark className="size-8" />
        <strong className="font-display text-base">Your study space</strong>
      </div>
      <nav aria-label="Student dashboard sections" className="lab-sidebar-sections">
        {SECTIONS.map((s) => (
          <Link
            key={s.value}
            to="/dashboard"
            search={{ view: s.value }}
            className={active === s.value ? "is-active" : ""}
            aria-current={active === s.value ? "page" : undefined}
          >
            <s.icon size={17} aria-hidden="true" />
            <span>
              <strong>{s.label}</strong>
              <small>{s.note}</small>
            </span>
          </Link>
        ))}
      </nav>
      <nav aria-label="Shortcuts" className="lab-sidebar-shortcuts">
        {GROUPS.map((group) => (
          <div key={group.title} className="lab-sidebar-group">
            <span className="lab-sidebar-group-title">{group.title}</span>
            {group.links.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to}>
                <Icon size={15} aria-hidden="true" /> {label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <p className="lab-sidebar-note">Understand the rule. Take the skill with you.</p>
    </aside>
  );
}
