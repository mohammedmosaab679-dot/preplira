import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept for links and bookmarks; the page lives in Practice.
export const Route = createFileRoute("/training")({
  validateSearch: (search: Record<string, unknown>): { focus?: string } =>
    typeof search["focus"] === "string" ? { focus: search["focus"].slice(0, 60) } : {},
  beforeLoad: ({ search }) => {
    throw redirect({
      to: "/practice",
      search: { view: "daily", ...(search.focus ? { focus: search.focus } : {}) },
    });
  },
});
