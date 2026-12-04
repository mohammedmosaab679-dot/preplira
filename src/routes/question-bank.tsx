import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address kept for links and bookmarks; the question bank lives in Practice.
export const Route = createFileRoute("/question-bank")({
  validateSearch: (search: Record<string, unknown>): { ids?: string; subject?: "rw" | "math" } => ({
    ...(typeof search["ids"] === "string" ? { ids: search["ids"].slice(0, 2500) } : {}),
    ...(search["subject"] === "rw" || search["subject"] === "math"
      ? { subject: search["subject"] }
      : {}),
  }),
  beforeLoad: ({ search }) => {
    throw redirect({ to: "/practice", search: { view: "bank", ...search } });
  },
});
