import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  HOME_LINK,
  PRACTICE_MENU_ITEMS,
  TOP_LINKS,
  moreMenuItems,
  navigationSection,
  topNavItem,
  type MenuItem,
} from "@/lib/navigation";
import { useAuth } from "@/hooks/use-auth";
import { FirstVisitNote } from "@/components/FindYourWay";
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
import { WinterBarDecor } from "./WinterBarDecor";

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

function MobileLink({
  item,
  pathname,
  search,
  onNavigate,
}: {
  item: MenuItem;
  pathname: string;
  search: { view?: unknown; assistant?: unknown };
  onNavigate: (() => void) | undefined;
}) {
  const current = isCurrent(item, pathname, search);
  return (
    <Link
      to={item.to}
      {...(item.hash ? { hash: item.hash } : {})}
      onClick={onNavigate}
      aria-current={current ? "page" : undefined}
      className={"lab-mobile-destination " + (current ? "is-active" : "")}
    >
      <strong>{item.label}</strong>
    </Link>
  );
}

export function LabNavigation({
  onNavigate,
  showQuestionAssistant = false,
  teacher = false,
}: {
  onNavigate?: () => void;
  showQuestionAssistant?: boolean;
  teacher?: boolean;
}) {
  const { pathname, search } = useRouterState({ select: (s) => s.location });
  const current = topNavItem(pathname, search);
  return (
    <nav aria-label="Mobile navigation" className="grid gap-1">
      <MobileLink item={HOME_LINK} pathname={pathname} search={search} onNavigate={onNavigate} />
      <details className="prep-nav-section" open={current === "practice"}>
        <summary>
          <span>Practice</span>
          <ChevronDown size={14} aria-hidden="true" />
        </summary>
        {PRACTICE_MENU_ITEMS.map((item) => (
          <MobileLink
            key={item.label}
            item={item}
            pathname={pathname}
            search={search}
            onNavigate={onNavigate}
          />
        ))}
      </details>
      {TOP_LINKS.map((item) => (
        <MobileLink
          key={item.label}
          item={item}
          pathname={pathname}
          search={search}
          onNavigate={onNavigate}
        />
      ))}
      <details className="prep-nav-section" open={current === "more"}>
        <summary>
          <span>More</span>
          <ChevronDown size={14} aria-hidden="true" />
        </summary>
        {moreMenuItems(teacher).map((item) => (
          <MobileLink
            key={item.label}
            item={item}
            pathname={pathname}
            search={search}
            onNavigate={onNavigate}
          />
        ))}
        {showQuestionAssistant &&
          assistantDestinations.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              search={{ assistant: true }}
              onClick={onNavigate}
              aria-current={pathname === to && search.assistant === true ? "page" : undefined}
              className="lab-mobile-destination"
            >
              <strong>AI Question Assistant · {label}</strong>
            </Link>
          ))}
      </details>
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
  const teacher = role === "teacher";
  const [mobile, setMobile] = useState(false);
  const { pathname, search } = useRouterState({ select: (s) => s.location });
  const current = topNavItem(pathname, search);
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
  const menuLink = (item: MenuItem) => (
    <DropdownMenuItem key={item.label} asChild>
      <Link
        to={item.to}
        {...(item.hash ? { hash: item.hash } : {})}
        aria-current={isCurrent(item, pathname, search) ? "page" : undefined}
        className="px-3 py-2"
      >
        {item.label}
      </Link>
    </DropdownMenuItem>
  );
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
            </span>
          </Link>
        </div>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <Link
            to="/home"
            aria-current={pathname === "/home" || pathname === "/" ? "page" : undefined}
            className={`lab-primary-link${pathname === "/home" || pathname === "/" ? " is-active" : ""}`}
          >
            Home
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={`lab-primary-link inline-flex items-center gap-2${current === "practice" ? " is-active" : ""}`}
              >
                Practice <ChevronDown size={14} aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56 border-line bg-paper p-1.5 text-ink">
              {PRACTICE_MENU_ITEMS.map(menuLink)}
            </DropdownMenuContent>
          </DropdownMenu>
          {TOP_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              aria-current={current === topNavItem(item.to) ? "page" : undefined}
              className={`lab-primary-link${current === topNavItem(item.to) ? " is-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={`lab-primary-link inline-flex items-center gap-2${current === "more" ? " is-active" : ""}`}
              >
                More <ChevronDown size={14} aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-60 border-line bg-paper p-1.5 text-ink">
              {moreMenuItems(teacher).map(menuLink)}
              {showQuestionAssistant && (
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="px-3 py-2">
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
        </nav>
        <div className="lab-header-actions flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* On narrow phones these two move into the menu, so the bar keeps account and menu visible. */}
          <span className="lab-header-secondary">
            <ThemeToggle />
            <LabSearch />
          </span>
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
      <FirstVisitNote />
      {mobile && (
        <div
          id="lab-mobile-menu"
          className="max-h-[75dvh] overflow-y-auto border-t border-line bg-paper px-5 py-5 lg:hidden"
        >
          <div className="lab-menu-extras mb-4 items-center gap-2">
            <ThemeToggle />
            <LabSearch />
          </div>
          <LabNavigation
            onNavigate={close}
            showQuestionAssistant={showQuestionAssistant}
            teacher={teacher}
          />
        </div>
      )}
    </header>
  );
}
