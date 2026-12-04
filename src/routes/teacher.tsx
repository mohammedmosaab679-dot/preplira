import { NO_INDEX } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { TeachersHub } from "@/components/TeachersHub";
export const Route = createFileRoute("/teacher")({
  component: TeachersHub,
  head: () => ({ meta: [{ title: "Teachers Hub | Preplira" }, NO_INDEX] }),
});
