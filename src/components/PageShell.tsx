import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/LabNavigation";
import {
  PRIMARY_NAV_ITEMS,
  competitiveDestination,
  navigationSection,
  topNavItem,
} from "@/lib/navigation";
import { PolicyLinks } from "./PolicyLinks";
import { PracticeTabs } from "./PracticeTabs";
import { BrandMark } from "./BrandMark";
export function PageShell({
  title,
  intro,
  children,
  embedded = false,
}: {
  kicker: string;
  title: string;
  intro?: string;
  children: ReactNode;
  embedded?: boolean;
}) {
  const { pathname, search } = useRouterState({ select: (state) => state.location });
  const competitive = competitiveDestination(pathname, search);
  const parent = competitive
    ? { to: "/competitive" as const, label: "Competitive" }
    : topNavItem(pathname) === "learn"
      ? { to: "/learn" as const, label: "Learn" }
      : PRIMARY_NAV_ITEMS.find((item) => item.to === navigationSection(pathname));
  const practiceTabs =
    ["/practice", "/english", "/math", "/vocab"].includes(pathname.replace(/\/$/, "")) &&
    topNavItem(pathname) === "practice";
  if (embedded) return <div className="lab-embedded-tool">{children}</div>;
  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <SiteHeader />
      <main id="main-content" className="mx-auto max-w-[1440px] px-5 py-8 md:px-6 md:py-10">
        <div className="min-w-0">
          {parent && (pathname !== parent.to || (competitive && competitive !== "arena")) && (
            <Link
              to={parent.to}
              search={{}}
              className="mb-6 inline-block text-xs font-semibold text-muted-foreground hover:text-tomato"
            >
              ← {parent.label}
            </Link>
          )}
          <div className="animate-rise mb-7 max-w-3xl">
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance md:text-5xl">
              {title}
            </h1>
            {intro && (
              <p className="mt-4 max-w-[64ch] text-sm leading-7 text-muted-foreground md:text-base">
                {intro}
              </p>
            )}
          </div>
          {practiceTabs && <PracticeTabs />}
          <div className="animate-rise [animation-delay:80ms]">{children}</div>
        </div>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-xs text-muted-foreground">
          <Link to="/" className="flex items-center gap-2">
            <BrandMark className="size-8" />
            <span className="font-display text-sm text-ink">
              Prep<span className="lab-wordmark-accent">lira</span>
            </span>
          </Link>
          <span>Independent practice platform · Standard is free</span>
          <Link to="/pro" className="font-semibold text-tomato">
            Explore Pro →
          </Link>
          <div className="w-full">
            <PolicyLinks />
          </div>
        </div>
      </footer>
    </div>
  );
}
export function LoginGate({ what, returnTo = "/" }: { what: string; returnTo?: string }) {
  return (
    <div className="lab-card p-7">
      <h2 className="mt-3 font-display text-2xl">Keep your learning connected.</h2>
      <p className="mt-2 mb-5 text-sm leading-6 text-muted-foreground">Log in to {what}.</p>
      <Link to="/auth" search={{ returnTo }} className="lab-button">
        Log in →
      </Link>
    </div>
  );
}
