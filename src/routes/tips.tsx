import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept for links and bookmarks; the page lives in Learn.
export const Route = createFileRoute("/tips")({
  beforeLoad: () => {
    throw redirect({ to: "/learn", search: { view: "resources", resource: "strategies" } });
  },
});
