import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept for links and bookmarks; the page lives in the dashboard.
export const Route = createFileRoute("/mistake-lab")({
  beforeLoad: () => {
    throw redirect({
      to: "/dashboard",
      search: { view: "revision", ai: true },
      hash: "ai-mistake-lab",
    });
  },
});
