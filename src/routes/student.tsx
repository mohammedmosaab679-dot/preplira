import { NO_INDEX } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { StudentClassroom } from "@/components/StudentClassroom";
export const Route = createFileRoute("/student")({
  component: StudentClassroom,
  head: () => ({ meta: [{ title: "Student Hub | Preplira" }, NO_INDEX] }),
});
