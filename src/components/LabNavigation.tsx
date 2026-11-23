import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown, Menu, X } from "lucide-react";
import {
  AI_NAV_ITEMS,
  PRIMARY_NAV_ITEMS,
  competitiveDestination,
  navigationSection,
} from "@/lib/navigation";
import { LabSearch } from "@/components/LabSearch";
import { AccountMenu } from "@/components/AccountMenu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "./ThemeToggle";
import { SiteNotifications } from "./SiteNotifications";
import { CompetitiveNavigation } from "./CompetitiveNavigation";

const prepLinks = [...PRIMARY_NAV_ITEMS, ...AI_NAV_ITEMS];

export function LabNavigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav aria-label="Mobile navigation" className="grid gap-1">
      <CompetitiveNavigation layout="section" onNavigate={onNavigate} />
      <details
        className="prep-nav-section"
        open={Boolean(navigationSection(pathname) && !competitiveDestination(pathname))}
      >
        <summary>
          <BookOpen size={17} aria-hidden="true" />
          <span>Prep</span>
          <ChevronDown size={14} aria-hidden="true" />
        </summary>
        {prepLinks.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            aria-current={navigationSection(pathname) === item.to ? "page" : undefined}
            className={
              "lab-mobile-destination " +
              (navigationSection(pathname) === item.to ? "is-active" : "")
            }
          >
            <span>
              <strong>{item.label}</strong>
              <span>{item.description}</span>
            </span>
            <ArrowUpRight size={17} />
          </Link>
        ))}
      </details>
      <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-4 text-xs">
        <Link to="/home" onClick={onNavigate} className="font-semibold">
          Home
        </Link>
        <Link to="/pro" onClick={onNavigate} className="font-semibold text-tomato">
          Pro · $7.99/month
        </Link>
      </div>
    </nav>
  );
}

export function SiteHeader() {
  const [mobile, setMobile] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={`lab-primary-link inline-flex items-center gap-2${navigationSection(pathname) && !competitiveDestination(pathname) ? " is-active" : ""}`}
              >
                <BookOpen size={17} aria-hidden="true" />
                Prep <ChevronDown size={14} aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="w-[min(22rem,calc(100vw-2rem))] border-line bg-paper p-1.5 text-ink"
            >
              {prepLinks.map((item) => (
                <DropdownMenuItem key={item.to} asChild>
                  <Link
                    to={item.to}
                    aria-current={pathname === item.to ? "page" : undefined}
                    className="flex-col items-start gap-1 px-3 py-2"
                  >
                    <strong>{item.label}</strong>
                    <small className="text-muted-foreground">{item.description}</small>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <CompetitiveNavigation layout="menu" />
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
      </div>
      {mobile && (
        <div
          id="lab-mobile-menu"
          className="max-h-[75dvh] overflow-y-auto border-t border-line bg-paper px-5 py-5 lg:hidden"
        >
          <LabNavigation onNavigate={close} />
        </div>
      )}
    </header>
  );
}
