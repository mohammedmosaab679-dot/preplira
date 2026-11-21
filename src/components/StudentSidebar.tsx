import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarDays,
  LayoutDashboard,
  RotateCcw,
  Users,
  Download,
  ArrowUpRight,
  FileText,
  ListFilter,
  PencilRuler,
  Swords,
  Trophy,
  Gift,
} from "lucide-react";

export function StudentSidebar({ active }: { active: string }) {
  const sections = [
    { value: "overview", label: "Overview", icon: LayoutDashboard, note: "Your next useful step" },
    { value: "plan", label: "Study plan", icon: CalendarDays, note: "A rhythm you can keep" },
    {
      value: "revision",
      label: "Mistakes & recall",
      icon: RotateCcw,
      note: "Make the method stick",
    },
    {
      value: "progress",
      label: "Progress & backup",
      icon: Download,
      note: "Your record, in your hands",
    },
  ];
  return (
    <aside className="lab-student-sidebar">
      <div className="lab-sidebar-heading">
        <img src="/preplira-logo.png" alt="" className="size-10 rounded-full" />
        <div>
          <strong className="font-display text-lg">Your study space</strong>
          <span className="mt-1 block text-[10px] text-muted-foreground">
            One plan. Steady progress.
          </span>
        </div>
      </div>
      <nav aria-label="Student dashboard sections" className="lab-sidebar-sections">
        {sections.map((s) => (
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
      <div className="lab-sidebar-shortcuts">
        <span className="lab-eyebrow text-muted-foreground">Keep going</span>
        <Link to="/learn">
          <BookOpen size={15} /> Learning library <ArrowUpRight size={12} />
        </Link>
        <Link to="/student">
          <Users size={15} /> Student Hub <ArrowUpRight size={12} />
        </Link>
        <Link to="/practice">
          <PencilRuler size={15} /> Daily practice <ArrowUpRight size={12} />
        </Link>
        <Link to="/competitive">
          <Swords size={15} /> Competitive practice <ArrowUpRight size={12} />
        </Link>
        <Link to="/tournaments">
          <Trophy size={15} /> Tournaments <ArrowUpRight size={12} />
        </Link>
        <Link to="/ranks">
          <Trophy size={15} /> Global rankings <ArrowUpRight size={12} />
        </Link>
        <Link to="/rewards">
          <Gift size={15} /> Redeem rewards <ArrowUpRight size={12} />
        </Link>
        <Link to="/credit-store">
          <Gift size={15} /> Credit Store <ArrowUpRight size={12} />
        </Link>
        <Link to="/question-bank">
          <ListFilter size={15} /> Question bank <ArrowUpRight size={12} />
        </Link>
        <Link to="/mock-exam">
          <FileText size={15} /> Exam simulator <ArrowUpRight size={12} />
        </Link>
        <Link to="/english">
          <BookOpen size={15} /> English Hub <ArrowUpRight size={12} />
        </Link>
        <Link to="/math">
          <PencilRuler size={15} /> Math Hub <ArrowUpRight size={12} />
        </Link>
        <Link to="/real-exams">
          <FileText size={15} /> Practice exams & papers <ArrowUpRight size={12} />
        </Link>
        <Link to="/december-outlook">
          <BookOpen size={15} /> Free December outlook <ArrowUpRight size={12} />
        </Link>
      </div>
      <p className="lab-sidebar-note">
        Understand the rule.
        <br />
        Take the skill with you.
      </p>
    </aside>
  );
}
