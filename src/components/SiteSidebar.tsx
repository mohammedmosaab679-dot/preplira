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
  Crown,
  FileUp,
  Mountain,
  Target,
} from "lucide-react";
import { CompetitiveNavigation } from "./CompetitiveNavigation";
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
  const hub = role === "teacher";
  const groups = [
    {
      label: "Prep",
      links: [
        { to: "/dashboard", label: "My dashboard", icon: LayoutDashboard },
        { to: "/english", label: "English Hub", icon: BookOpen },
        { to: "/math", label: "Math Hub", icon: PencilRuler },
        { to: "/vocab", label: "Vocab", icon: BookOpen },
        { to: "/practice", label: "Daily practice", icon: PencilRuler },
        { to: "/question-bank", label: "Question bank", icon: ListFilter },
        { to: "/learn", label: "Learning library", icon: BookOpen },
        {
          to: hub ? "/teacher" : "/student",
          label: hub ? "Teachers Hub" : "Student Hub",
          icon: hub ? GraduationCap : Users,
        },
      ],
    },
    {
      label: "Exam Center",
      links: [
        { to: "/mock-exam", label: "Exam Center", icon: FileText },
        { to: "/mock-exam", hash: "module-two", label: "Hard Module 2 · Pro", icon: Mountain },
        { to: "/mock-exam", hash: "pdf-exam", label: "PDF to exam · Pro", icon: FileUp },
        { to: "/real-exams", label: "Practice exams & papers", icon: FileText },
        { to: "/december-outlook", label: "December forecast", icon: Sparkles },
      ],
    },
    {
      label: "AI Tools",
      links: [
        ...AI_NAV_ITEMS.map((item) => ({ to: item.to, label: item.label, icon: Sparkles })),
        { to: "/dashboard", hash: "score-boost", label: "Score Boost · Pro", icon: Target },
        { to: "/pro", label: "Pro membership", icon: Crown },
      ],
    },
  ];
  return (
    <aside className="lab-global-sidebar">
      <details open={expanded} onToggle={(event) => setExpanded(event.currentTarget.open)}>
        <summary className="lab-eyebrow">Preplira · Sections</summary>
        <nav aria-label="Site sections" className="mt-4 grid gap-3">
          <CompetitiveNavigation layout="section" />
          {groups.map((group) => (
            <div key={group.label} className="grid gap-1" role="group" aria-label={group.label}>
              <p className="lab-eyebrow px-2.5 text-muted-foreground">{group.label}</p>
              {group.links.map((item) => {
                const hash = "hash" in item ? item.hash : undefined;
                const current = !hash && pathname === item.to;
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    {...(hash ? { hash } : {})}
                    aria-current={current ? "page" : undefined}
                    className={current ? "is-active" : ""}
                  >
                    <item.icon size={16} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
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
