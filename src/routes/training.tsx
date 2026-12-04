import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept for links and bookmarks; the page lives in Practice.
export const Route = createFileRoute("/training")({
  beforeLoad: () => {
    throw redirect({ to: "/practice", search: { view: "daily" } });
  },
});
