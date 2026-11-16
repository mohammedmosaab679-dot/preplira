import { createFileRoute } from "@tanstack/react-router";
import { StudentClassroom } from "@/components/StudentClassroom";
export const Route = createFileRoute("/classroom")({
  component: StudentClassroom,
  head: () => ({ meta: [{ title: "My Classroom & Homework | Preplira" }] }),
});
