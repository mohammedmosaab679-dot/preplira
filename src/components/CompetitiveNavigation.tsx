import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  CloudRain,
  Gamepad2,
  Gift,
  GraduationCap,
  Medal,
  Store,
  Swords,
  Users,
} from "lucide-react";
import { COMPETITIVE_NAV_ITEMS, competitiveDestination } from "@/lib/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const icons = {
  arena: Gamepad2,
  rain: CloudRain,
  full: GraduationCap,
  tournaments: CalendarDays,
  classroom: Users,
  challenges: Swords,
  ranks: Medal,
  rewards: Gift,
  store: Store,
};

export function CompetitiveNavigation({
  layout,
  onNavigate,
}: {
  layout: "menu" | "section" | "cards";
  onNavigate?: (() => void) | undefined;
}) {
  const current = useRouterState({
    select: ({ location }) => competitiveDestination(location.pathname, location.search),
  });
  const links = COMPETITIVE_NAV_ITEMS.filter(
    (item) => layout !== "cards" || item.id !== "arena",
  ).map((item) => {
    const Icon = icons[item.id];
    const active = current === item.id;
    const link = (
      <Link
        key={item.id}
        to={item.to}
        search={item.search}
        onClick={onNavigate}
        className={`competitive-nav-link${active ? " is-active" : ""}`}
        aria-current={active ? "page" : undefined}
      >
        <span className="competitive-nav-icon">
          <Icon size={17} aria-hidden="true" />
        </span>
        <span className="competitive-nav-text">
          <strong>{item.label}</strong>
          <small>{item.description}</small>
        </span>
        {layout === "cards" && <ArrowUpRight className="ml-auto" size={16} aria-hidden="true" />}
      </Link>
    );
    return layout === "menu" ? (
      <DropdownMenuItem key={item.id} asChild>
        {link}
      </DropdownMenuItem>
    ) : (
      link
    );
  });

  if (layout === "menu") {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className={`lab-primary-link competitive-nav-trigger${current ? " is-active" : ""}`}
          >
            <Gamepad2 size={17} aria-hidden="true" />
            Competitive
            <ChevronDown size={14} aria-hidden="true" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="competitive-nav-menu" align="start">
          {links}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  if (layout === "cards") {
    return (
      <nav aria-label="Competitive subsections" className="competitive-nav-cards">
        {links}
      </nav>
    );
  }

  return (
    <details className="competitive-nav-section" open={Boolean(current)}>
      <summary>
        <Gamepad2 size={17} aria-hidden="true" />
        <span>Competitive</span>
        <ChevronDown size={14} className="competitive-nav-chevron" aria-hidden="true" />
      </summary>
      <div className="competitive-nav-section-links">{links}</div>
    </details>
  );
}
