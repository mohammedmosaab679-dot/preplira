import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  ListFilter,
  PencilRuler,
  FileText,
  Users,
  Sparkles,
  Swords,
  Trophy,
  Gift,
} from "lucide-react";
import { AI_NAV_ITEMS } from "@/lib/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useAccountRole } from "@/hooks/use-account-role";
import { useEffect, useState } from "react";

export function SiteSidebar() {
  const [expanded, setExpanded] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 851px)");
    const update = () => setExpanded(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { user } = useAuth();
  const { role } = useAccountRole(user);
  const links = [
    { to: "/dashboard", label: "My dashboard", icon: LayoutDashboard },
    { to: "/learn", label: "Learning library", icon: BookOpen },
    { to: "/english", label: "English Hub", icon: BookOpen },
    { to: "/vocab", label: "Vocab", icon: BookOpen },
    { to: "/math", label: "Math Hub", icon: PencilRuler },
    { to: "/practice", label: "Daily practice", icon: PencilRuler },
    { to: "/question-bank", label: "Question bank", icon: ListFilter },
    { to: "/competitive", label: "Competitive practice", icon: Swords },
    { to: "/tournaments", label: "Tournaments", icon: Trophy },
    { to: "/ranks", label: "Global credit rankings", icon: Trophy },
    { to: "/rewards", label: "Redeem rewards", icon: Gift },
    { to: "/credit-store", label: "Credit Store", icon: Gift },
    { to: "/mock-exam", label: "Exam simulator · Free / Pro", icon: FileText },
    { to: "/real-exams", label: "Practice exams & papers", icon: FileText },
    { to: "/december-outlook", label: "December outlook · Free", icon: Sparkles },
    {
      to: role === "teacher" ? "/teacher" : "/student",
      label: role === "teacher" ? "Teachers Hub" : "Student Hub",
      icon: role === "teacher" ? GraduationCap : Users,
    },
    ...AI_NAV_ITEMS.map((item) => ({ ...item, icon: Sparkles })),
    { to: "/pro", label: "Pro membership", icon: Sparkles },
  ] as const;
  return (
    <aside className="lab-global-sidebar">
      <details open={expanded} onToggle={(event) => setExpanded(event.currentTarget.open)}>
        <summary className="lab-eyebrow">Preplira · Sections</summary>
        <nav aria-label="Site sections" className="mt-4 grid gap-1">
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={pathname === item.to ? "page" : undefined}
              className={pathname === item.to ? "is-active" : ""}
            >
              <item.icon size={16} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-6 border-t border-line pt-5">
          <p className="font-display text-lg text-moss">
            A little practice.
            <br />A clearer next step.
          </p>
        </div>
      </details>
    </aside>
  );
}
