import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ComplimentaryTrialNotice } from "@/components/ComplimentaryTrialNotice";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { BackgroundRain } from "@/components/WelcomeTour";
import { recordPageView } from "@/lib/page-views";
import { WinterSnow } from "@/components/WinterSnow";
import { NewYearSky } from "@/components/NewYearSky";
import { EntryTour } from "@/components/EntryTour";
import { competitiveDestination } from "@/lib/navigation";
import appCss from "../styles.css?url";
import trackCss from "../track-themes.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { canonicalUrl } from "@/lib/seo";
import { rememberReferral } from "@/lib/referrals";
import { trackFromPath } from "@/lib/track";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-ink"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        {import.meta.env.DEV && (
          <pre className="mt-4 max-h-40 overflow-auto rounded-xl bg-ink/5 p-3 text-left font-mono text-xs whitespace-pre-wrap text-tomato">
            {error instanceof Error ? `${error.name}: ${error.message}` : String(error)}
          </pre>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-ink"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-ink px-5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-ink hover:text-paper"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Preplira | Practice, Mock Exams & Teacher Classes" },
      {
        name: "description",
        content:
          "Preplira: full-length SAT practice, smart study tools, friend challenges, teacher assignments, and personalized progress.",
      },
      {
        property: "og:title",
        content: "Preplira | Practice, Mock Exams & Teacher Classes",
      },
      {
        property: "og:description",
        content:
          "Full-length mock SAT exams, teacher classrooms, assignments, and targeted practice at Preplira.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/preplira-share.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: trackCss },
      { rel: "icon", href: "/favicon.ico", sizes: "16x16 32x32 64x64" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/preplira-icon-192.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const nonce = useRouter().options.ssr?.nonce;
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const canonical = canonicalUrl(pathname);
  // ACT and AP pages carry their own palette; the attribute changes with the page, so the
  // server render already has the right colours.
  return (
    <html lang="en" data-track={trackFromPath(pathname)} suppressHydrationWarning>
      <head>
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('sel:theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';document.documentElement.classList.toggle('side-menu',localStorage.getItem('preplira:menu')==='side');}catch(e){}`,
          }}
        />
        <HeadContent />
        <link rel="canonical" href={canonical} />
        <meta property="og:url" content={canonical} />
      </head>
      <body>
        <div className="site-drift" aria-hidden="true" />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const router = useRouter();

  useEffect(() => recordPageView(pathname), [pathname]);

  // Remember a friend's invite (?ref=) so it can pay out after the first practice test.
  useEffect(() => rememberReferral(window.location.search), []);

  // Menu links such as /mock-exam#module-two land on their section, also when it renders late.
  const hash = useRouterState({ select: (state) => state.location.hash });
  useEffect(() => {
    if (!hash) return;
    let tries = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(hash);
      if (target || ++tries > 20) window.clearInterval(timer);
      target?.scrollIntoView?.({ block: "start" });
    }, 150);
    return () => window.clearInterval(timer);
  }, [hash, pathname]);

  useEffect(() => {
    // The public homepage should remain previewable even before Supabase is configured.
    // Auth turns on automatically once the VITE_SUPABASE_* variables are present.
    if (!isSupabaseConfigured()) return undefined;

    try {
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((event) => {
        if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
        router.invalidate();
        if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
      });
      return () => subscription.unsubscribe();
    } catch (error) {
      console.warn("[Supabase] Auth listener could not start; continuing in guest mode.", error);
    }
    return undefined;
  }, [router, queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <BackgroundRain
        arcade={Boolean(competitiveDestination(pathname))}
        quiet={!competitiveDestination(pathname) && pathname !== "/home"}
      />
      <WinterSnow competitive={Boolean(competitiveDestination(pathname))} />
      <NewYearSky competitive={Boolean(competitiveDestination(pathname))} />
      <Outlet />
      <EntryTour />
      <ComplimentaryTrialNotice />
    </QueryClientProvider>
  );
}
