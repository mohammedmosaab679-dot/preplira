import { Link } from "@tanstack/react-router";
import { CalendarDays, Download, LayoutDashboard, RotateCcw } from "lucide-react";

/** The four parts of Progress. Everything else is in the top menu, so it is not repeated here. */
const SECTIONS = [
  { value: "overview", label: "Overview", icon: LayoutDashboard },
  { value: "plan", label: "Study plan", icon: CalendarDays },
  { value: "revision", label: "Mistakes", icon: RotateCcw },
  { value: "progress", label: "History", icon: Download },
] as const;

export function StudentSidebar({ active }: { active: string }) {
  return (
    <aside className="lab-student-sidebar">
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
            <strong>{s.label}</strong>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
