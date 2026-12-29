import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/LabNavigation";
import { BrandMark } from "@/components/BrandMark";
import { PolicyLinks } from "@/components/PolicyLinks";

/** Page frame for ACT and AP: the same header and footer as SAT, in the test's colours. */
export function TrackFrame({
  children,
  homeTo,
  tagline,
}: {
  children: ReactNode;
  homeTo: string;
  tagline: string;
}) {
  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <SiteHeader />
      <main id="main-content">{children}</main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-xs text-muted-foreground">
          <Link to={homeTo} className="flex items-center gap-2">
            <BrandMark className="size-8" />
            <span className="font-display text-sm text-ink">
              Prep<span className="lab-wordmark-accent">lira</span>
            </span>
          </Link>
          <span>{tagline}</span>
          <span>Independent practice. Not affiliated with ACT, Inc., College Board or the EST.</span>
          <div className="w-full">
            <PolicyLinks />
          </div>
        </div>
      </footer>
    </div>
  );
}

/** Title block used on every ACT and AP page below the hub. */
export function TrackPageTitle({
  kicker,
  title,
  intro,
  back,
}: {
  kicker: string;
  title: string;
  intro?: string;
  back?: { to: string; label: string };
}) {
  return (
    <div className="mb-8 max-w-3xl">
      {back && (
        <Link
          to={back.to}
          className="mb-6 inline-block text-xs font-semibold text-muted-foreground hover:text-tomato"
        >
          ← {back.label}
        </Link>
      )}
      <p className="track-rise font-mono text-xs uppercase tracking-[0.16em] text-tomato">
        {kicker}
      </p>
      <h1 className="track-rise mt-3 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-balance [animation-delay:60ms] md:text-5xl">
        {title}
      </h1>
      {intro && (
        <p className="track-rise mt-4 max-w-[62ch] text-sm leading-7 text-muted-foreground [animation-delay:120ms] md:text-base">
          {intro}
        </p>
      )}
    </div>
  );
}

export function TrackSection({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-6xl px-5 py-10 md:px-6 md:py-12">{children}</div>;
}
