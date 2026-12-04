import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept for links and bookmarks; the page lives in the dashboard.
export const Route = createFileRoute("/review-plan")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard", search: { view: "plan", ai: true }, hash: "ai-study-plan" });
  },
});
