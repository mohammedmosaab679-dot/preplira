import { z } from "zod";

export const examQuestionSchema = z.object({
  passage: z.string().max(2500).default(""),
  prompt: z.string().min(5).max(1000),
  options: z.array(z.string().min(1).max(600)).length(4),
  answer: z.number().int().min(0).max(3),
  explanation: z.string().min(5).max(2000),
});
export const teacherDraftSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("exam"),
    title: z.string().min(3).max(150),
    instructions: z.string().max(2000),
    questions: z.array(examQuestionSchema).min(3).max(10),
  }),
  z.object({
    kind: z.literal("announcement"),
    title: z.string().min(3).max(150),
    body: z.string().min(1).max(15000),
  }),
  z.object({
    kind: z.literal("sort"),
    title: z.string().min(3).max(150),
    files: z
      .array(
        z.object({
          id: z.string().uuid(),
          title: z.string().min(1).max(150),
          folder: z.string().min(1).max(80),
        }),
      )
      .min(1)
      .max(50),
  }),
]);
export type TeacherDraftContent = z.infer<typeof teacherDraftSchema>;
export type HubCourse = {
  id: string;
  teacher_id: string;
  title: string;
  description: string;
  join_code: string;
  status: "draft" | "published";
  enrollment_open: boolean;
  listed?: boolean;
};
export type HubFile = {
  id: string;
  title: string;
  file_path: string;
  folder: string;
  class_id: string;
  created_at: string;
};
export type HubAssignment = {
  id: string;
  title: string;
  instructions: string;
  due_at: string | null;
  points: number;
  class_id: string;
};
export type HubAnnouncement = { id: string; title: string; body: string; created_at: string };
export type HubDraft = {
  id: string;
  title: string;
  kind: TeacherDraftContent["kind"];
  content: TeacherDraftContent;
  published_at: string | null;
  created_at: string;
};
export const MATERIAL_ACCEPT = ".pdf,.docx,.png,.jpg,.jpeg,.txt";
export function validateHubFile(file: File) {
  if (file.size > 15 * 1024 * 1024) throw new Error("Choose a file smaller than 15 MB.");
  if (!/\.(pdf|docx|png|jpe?g|txt)$/i.test(file.name))
    throw new Error("Choose a PDF, Word document, image, or text file.");
}
export function safeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100);
}
export function draftStudentText(draft: Extract<TeacherDraftContent, { kind: "exam" }>) {
  return [
    draft.instructions,
    ...draft.questions.map(
      (q, i) =>
        `${i + 1}. ${q.passage}\n${q.prompt}\n${q.options.map((o, j) => `${"ABCD"[j]}. ${o}`).join("\n")}`,
    ),
  ].join("\n\n");
}
