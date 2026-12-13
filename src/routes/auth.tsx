import { createFileRoute } from "@tanstack/react-router";
import { AuthPage } from "@/components/pages/AuthPage";
import { pageMeta } from "@/lib/seo";
import { safeReturnTo } from "@/lib/safe-return-to";

export const Route = createFileRoute("/auth")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { returnTo: string | undefined; mode?: "signup" } => ({
    returnTo: safeReturnTo(search["returnTo"]),
    ...(search["mode"] === "signup" ? { mode: "signup" as const } : {}),
  }),
  head: () => ({
    meta: [
      ...pageMeta(
        "Preplira: Free SAT Practice Tests, Lessons and AI Tutor | Log In",
        "Free digital SAT practice: full-length practice tests, Reading and Writing and Math lessons, skill drills and an AI tutor. Log in or create a free account.",
      ),
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});
