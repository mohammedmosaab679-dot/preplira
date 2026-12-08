import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Crown,
  FileText,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import {
  AI_TOOL_ITEMS,
  EXAM_NAV_ITEMS,
  PREP_MENU_ITEMS,
  navigationGroup,
  navigationSection,
  type MenuItem,
} from "@/lib/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useAccountRole } from "@/hooks/use-account-role";
import { LabSearch } from "@/components/LabSearch";
import { AccountMenu } from "@/components/AccountMenu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "./ThemeToggle";
import { SiteNotifications } from "./SiteNotifications";
import { CompetitiveNavigation } from "./CompetitiveNavigation";
import { WinterBarDecor } from "./WinterBarDecor";

type MenuGroup = {
  id: "prep" | "exams" | "ai";
  label: string;
  icon: typeof BookOpen;
  items: readonly MenuItem[];
};

const MENU_GROUPS: readonly MenuGroup[] = [
  { id: "prep", label: "Prep", icon: BookOpen, items: PREP_MENU_ITEMS },
  { id: "exams", label: "Exam Center", icon: FileText, items: EXAM_NAV_ITEMS },
  { id: "ai", label: "AI Tools", icon: Sparkles, items: AI_TOOL_ITEMS },
];

const assistantDestinations = [
  { to: "/math", label: "Math" },
  { to: "/english", label: "English" },
] as const;

/** The menu item for the current page: hash links never count as the current page. */
function isCurrent(
  item: MenuItem,
  pathname: string,
  search: { view?: unknown; assistant?: unknown },
) {
  if (item.hash) return false;
  if (item.to === "/question-bank")
    return pathname === "/question-bank" || (pathname === "/practice" && search.view === "bank");
  if (item.to === "/practice") return pathname.startsWith("/practice") && search.view !== "bank";
  if (item.to === "/dashboard") return pathname === "/dashboard" || pathname === "/revision";
  if (item.to === "/english" || item.to === "/math")
    return navigationSection(pathname) === item.to && search.assistant !== true;
  return pathname === item.to;
}

export function LabNavigation({
  onNavigate,
  showQuestionAssistant = false,
}: {
  onNavigate?: () => void;
  showQuestionAssistant?: boolean;
}) {
  const { pathname, search } = useRouterState({ select: (s) => s.location });
  const group = navigationGroup(pathname, search);
  return (
    <nav aria-label="Mobile navigation" className="grid gap-1">
      {MENU_GROUPS.map((menu) => (
        <details key={menu.id} className="prep-nav-section" open={group === menu.id}>
          <summary>
            <menu.icon size={17} aria-hidden="true" />
            <span>{menu.label}</span>
            <ChevronDown size={14} aria-hidden="true" />
          </summary>
          {menu.items.map((item) => {
            const current = isCurrent(item, pathname, search);
            return (
              <Link
                key={item.label}
                to={item.to}
                {...(item.hash ? { hash: item.hash } : {})}
                onClick={onNavigate}
                aria-current={current ? "page" : undefined}
                className={"lab-mobile-destination " + (current ? "is-active" : "")}
              >
                <span>
                  <strong>{item.label}</strong>
                  <span>{item.description}</span>
                </span>
                <ArrowUpRight size={17} />
              </Link>
            );
          })}
          {menu.id === "ai" && showQuestionAssistant && (
            <details open={search.assistant === true} className="border-t border-line px-3 py-2">
              <summary className="cursor-pointer py-2 text-sm font-semibold">
                AI Question Assistant
              </summary>
              {assistantDestinations.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  search={{ assistant: true }}
                  onClick={onNavigate}
                  aria-current={pathname === to && search.assistant === true ? "page" : undefined}
                  className="lab-mobile-destination pl-4"
                >
                  <strong>{label}</strong>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              ))}
            </details>
          )}
        </details>
      ))}
      <CompetitiveNavigation layout="section" onNavigate={onNavigate} />
      <Link
        to="/pro"
        onClick={onNavigate}
        aria-current={pathname === "/pro" ? "page" : undefined}
        className="lab-primary-link lab-pro-link"
      >
        <Crown size={17} aria-hidden="true" />
        Pro subscription
      </Link>
      <div className="mt-3 border-t border-line pt-4 text-xs">
        <Link to="/home" onClick={onNavigate} className="font-semibold">
          Home
        </Link>
      </div>
    </nav>
  );
}

export function SiteHeader() {
  const { user } = useAuth();
  const { role } = useAccountRole(user);
  const showQuestionAssistant = role === "student";
  const [mobile, setMobile] = useState(false);
  const { pathname, search } = useRouterState({ select: (s) => s.location });
  const group = navigationGroup(pathname, search);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setMobile(false);
  }, [pathname]);
  useEffect(() => {
    if (!mobile) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobile(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [mobile]);
  const close = () => setMobile(false);
  return (
    <header className="lab-site-header">
      <a href="#main-content" className="lab-skip-link">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 md:gap-5 md:px-6">
        <div className="flex min-w-0 flex-none items-center gap-2 sm:gap-3">
          <SiteNotifications />
          <Link to="/home" className="flex min-w-0 items-center gap-2.5" aria-label="Preplira home">
            <img
              src="/preplira-logo.png"
              alt=""
              className="size-9 rounded-full object-cover sm:size-10"
            />
            <span className="font-display text-sm font-semibold leading-tight sm:text-base">
              Preplira
              <span className="mt-0.5 hidden font-mono text-[9px] font-normal uppercase tracking-[.12em] text-muted-foreground sm:block">
                Learn it. Practice it. Master it.
              </span>
            </span>
          </Link>
        </div>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {MENU_GROUPS.map((menu) => (
            <DropdownMenu key={menu.id}>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className={`lab-primary-link inline-flex items-center gap-2${group === menu.id ? " is-active" : ""}`}
                >
                  <menu.icon size={17} aria-hidden="true" />
                  {menu.label} <ChevronDown size={14} aria-hidden="true" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-[min(22rem,calc(100vw-2rem))] border-line bg-paper p-1.5 text-ink"
              >
                {menu.items.map((item) => (
                  <DropdownMenuItem key={item.label} asChild>
                    <Link
                      to={item.to}
                      {...(item.hash ? { hash: item.hash } : {})}
                      aria-current={isCurrent(item, pathname, search) ? "page" : undefined}
                      className="flex-col items-start gap-1 px-3 py-2"
                    >
                      <strong>{item.label}</strong>
                      <small className="text-muted-foreground">{item.description}</small>
                    </Link>
                  </DropdownMenuItem>
                ))}
                {menu.id === "ai" && showQuestionAssistant && (
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger className="px-3 py-2 font-semibold">
                      AI Question Assistant
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="min-w-40 border-line bg-paper text-ink">
                      {assistantDestinations.map(({ to, label }) => (
                        <DropdownMenuItem key={to} asChild>
                          <Link
                            to={to}
                            search={{ assistant: true }}
                            aria-current={
                              pathname === to && search.assistant === true ? "page" : undefined
                            }
                          >
                            {label}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          <CompetitiveNavigation layout="menu" />
          <Link
            to="/pro"
            aria-current={pathname === "/pro" ? "page" : undefined}
            className="lab-primary-link lab-pro-link"
          >
            <Crown size={17} aria-hidden="true" />
            Pro
          </Link>
        </nav>
        <div className="lab-header-actions flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <LabSearch />
          <AccountMenu returnTo={pathname === "/home" ? "/dashboard" : pathname} />
          <button
            ref={toggleRef}
            onClick={() => setMobile((value) => !value)}
            className="lab-menu-toggle lg:hidden"
            aria-expanded={mobile}
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-controls="lab-mobile-menu"
          >
            {mobile ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        <WinterBarDecor />
      </div>
      {mobile && (
        <div
          id="lab-mobile-menu"
          className="max-h-[75dvh] overflow-y-auto border-t border-line bg-paper px-5 py-5 lg:hidden"
        >
          <LabNavigation onNavigate={close} showQuestionAssistant={showQuestionAssistant} />
        </div>
      )}
    </header>
  );
}
