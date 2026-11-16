import { createFileRoute } from "@tanstack/react-router";
import { TeachersHub } from "@/components/TeachersHub";
export const Route = createFileRoute("/teacher")({
  component: TeachersHub,
  head: () => ({ meta: [{ title: "Teachers Hub | Preplira" }] }),
});
