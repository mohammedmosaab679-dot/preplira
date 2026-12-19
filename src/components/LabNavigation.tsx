import { Link, useRouterState } from "@tanstack/react-router";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import {
  BarChart3,
  CalendarDays,
  Sparkles,
  Trophy,
  RotateCcw,
  ChevronDown,
  GraduationCap,
  House,
  Languages,
  Library,
  Menu,
  Target,
  Timer,
  X,
} from "lucide-react";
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
import { SidebarToggle } from "./SidebarToggle";
import { LayoutChooser } from "./LayoutChooser";
import { useMenuLayout } from "@/lib/menu-layout";
import { SiteNotifications } from "./SiteNotifications";
import { WinterBarDecor } from "./WinterBarDecor";
import { BrandMark } from "./BrandMark";
import { TrackSwitch } from "./TrackSwitch";
import {
  TRACK_INFO,
  isTrackLinkCurrent,
  trackFromPath,
  trackNav,
  trackNavItem,
  type TrackLink,
  type TrackNav,
} from "@/lib/track";

/** ACT and AP top bar: Home, a section or subject menu, direct links. Same layout as SAT. */
function TrackPrimaryLinks({
  nav,
  pathname,
  menuLink,
}: {
  nav: TrackNav;
  pathname: string;
  menuLink: (item: TrackLink) => ReactNode;
}) {
  const current = trackNavItem(nav, pathname);
  const search = useRouterState({ select: (state) => state.location.search });
  return (
    <>
      <Link
        to={nav.home.to}
        aria-current={current === "home" ? "page" : undefined}
        className={`lab-primary-link${current === "home" ? " is-active" : ""}`}
      >
        {nav.home.label}
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className={`lab-primary-link inline-flex items-center gap-2${current === "practice" ? " is-active" : ""}`}
          >
            {nav.practiceLabel} <ChevronDown size={14} aria-hidden="true" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-64 border-line bg-paper p-1.5 text-ink">
          {nav.practice.map(menuLink)}
        </DropdownMenuContent>
      </DropdownMenu>
      {nav.links.map((item) => {
        const active = current === item.to && isTrackLinkCurrent(item, pathname, search);
        return (
          <Link
            key={item.label}
            to={item.to}
            {...(item.search ? { search: item.search } : {})}
            aria-current={active ? "page" : undefined}
            className={`lab-primary-link${active ? " is-active" : ""}`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

function TrackMobileLinks({
  nav,
  pathname,
  onNavigate,
}: {
  nav: TrackNav;
  pathname: string;
  onNavigate: (() => void) | undefined;
}) {
  const search = useRouterState({ select: (state) => state.location.search });
  const row = (item: TrackLink) => {
    const current = isTrackLinkCurrent(item, pathname, search);
    return (
      <Link
        key={item.label + (item.hash ?? "")}
        to={item.to}
        {...(item.hash ? { hash: item.hash } : {})}
        {...(item.search ? { search: item.search } : {})}
        onClick={onNavigate}
        aria-current={current ? "page" : undefined}
        className={"lab-mobile-destination " + (current ? "is-active" : "")}
      >
        <strong>{item.label}</strong>
      </Link>
    );
  };
  return (
    <>
      {row(nav.home)}
      <details className="prep-nav-section" open={trackNavItem(nav, pathname) === "practice"}>
        <summary>
          <span>{nav.practiceLabel}</span>
          <ChevronDown size={14} aria-hidden="true" />
        </summary>
        {nav.practice.map(row)}
      </details>
      {nav.links.map(row)}
      <TrackSwitch variant="row" onNavigate={onNavigate} />
      <details className="prep-nav-section">
        <summary>
          <span>More</span>
          <ChevronDown size={14} aria-hidden="true" />
        </summary>
        {nav.more.map(row)}
      </details>
    </>
  );
}

const assistantDestinations = [
  { to: "/math", label: "Math" },
  { to: "/english", label: "English" },
] as const;

/** The sidebar layout's pages, grouped. It also replaces the dashboard's second panel. */
const SIDE_GROUPS = [
  {
    title: "",
    links: [
      { to: "/home", label: "Home", icon: House },
      { to: "/dashboard", label: "Dashboard", icon: BarChart3 },
      { to: "/practice", label: "Practice", icon: Target },
      { to: "/mock-exam", label: "Exams", icon: Timer },
      { to: "/question-bank", label: "Question bank", icon: Library },
      { to: "/dashboard", view: "plan", label: "Study plan", icon: CalendarDays },
      { to: "/dashboard", view: "revision", label: "Review mistakes", icon: RotateCcw },
      { to: "/learn", label: "Lessons", icon: GraduationCap },
      { to: "/vocab", label: "Vocab", icon: Languages },
      { to: "/ai-chat", label: "AI tutor", icon: Sparkles },
      { to: "/competitive", label: "Competitive", icon: Trophy },
    ],
  },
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
  const nav = trackNav(trackFromPath(pathname));
  if (nav)
    return (
      <nav aria-label="Mobile navigation" className="grid gap-1">
        <TrackMobileLinks nav={nav} pathname={pathname} onNavigate={onNavigate} />
      </nav>
    );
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
      <TrackSwitch variant="row" onNavigate={onNavigate} />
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
  const side = useMenuLayout().layout === "side";
  const track = trackFromPath(pathname);
  const nav = trackNav(track);
  const trackMenuLink = (item: TrackLink) => (
    <DropdownMenuItem key={item.label + (item.hash ?? "")} asChild>
      <Link
        to={item.to}
        {...(item.hash ? { hash: item.hash } : {})}
        {...(item.search ? { search: item.search } : {})}
        aria-current={isTrackLinkCurrent(item, pathname) ? "page" : undefined}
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
          <Link
            to={TRACK_INFO[track].home}
            className="flex min-w-0 items-center gap-2.5"
            aria-label="Preplira home"
          >
            <BrandMark className="size-9 sm:size-10" />
            <span className="font-display text-sm font-semibold leading-tight sm:text-base">
              Prep<span className="lab-wordmark-accent">lira</span>
            </span>
            {nav && (
              <span key={track} className="track-badge" aria-hidden="true">
                {TRACK_INFO[track].label}
              </span>
            )}
          </Link>
        </div>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav ? (
            <TrackPrimaryLinks nav={nav} pathname={pathname} menuLink={trackMenuLink} />
          ) : side ? (
            <>
              {SIDE_GROUPS.map((group) => (
                <Fragment key={group.title}>
                  {group.title && <p className="prep-side-label">{group.title}</p>}
                  {group.links.map((item) => {
                    const view = "view" in item ? item.view : undefined;
                    const active =
                      item.to === "/dashboard"
                        ? pathname === "/dashboard" &&
                          (view ? search.view === view : !search.view || search.view === "overview")
                        : item.to === "/home"
                          ? pathname === "/home" || pathname === "/"
                          : isCurrent({ ...item, description: "" }, pathname, search);
                    return (
                      <Link
                        key={item.label}
                        to={item.to}
                        search={view ? { view } : {}}
                        aria-current={active ? "page" : undefined}
                        className={`lab-primary-link${active ? " is-active" : ""}`}
                      >
                        <item.icon size={17} aria-hidden="true" />
                        {item.label}
                      </Link>
                    );
                  })}
                </Fragment>
              ))}
            </>
          ) : (
            <>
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
                <DropdownMenuContent
                  align="start"
                  className="w-56 border-line bg-paper p-1.5 text-ink"
                >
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
            </>
          )}
          <TrackSwitch />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={`lab-primary-link inline-flex items-center gap-2${!nav && current === "more" ? " is-active" : ""}`}
              >
                More <ChevronDown size={14} aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            {nav ? (
              <DropdownMenuContent
                align="start"
                className="w-60 border-line bg-paper p-1.5 text-ink"
              >
                {nav.more.map(trackMenuLink)}
              </DropdownMenuContent>
            ) : (
              <DropdownMenuContent
                align="start"
                className="w-60 border-line bg-paper p-1.5 text-ink"
              >
                {side && (
                  <>
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard" search={{ view: "progress" }} className="px-3 py-2">
                        Progress backup
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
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
            )}
          </DropdownMenu>
        </nav>
        {side && !nav && (
          <Link to="/pro" className="prep-upgrade">
            <span className="prep-upgrade-mark" aria-hidden="true">
              <BrandMark className="size-7" />
            </span>
            <span>
              <strong>Go Pro</strong>
            </span>
          </Link>
        )}
        <div className="lab-header-actions flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* On narrow phones these two move into the menu, so the bar keeps account and menu visible. */}
          <SidebarToggle />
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
      <LayoutChooser />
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
