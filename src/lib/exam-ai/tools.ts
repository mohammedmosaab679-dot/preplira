import { aiProfile, type AiExam } from "./profile";

export const AI_TOOLS = ["chat", "question", "check", "mistakes", "plan", "pdf"] as const;
export type AiTool = (typeof AI_TOOLS)[number];

/** The subject and tool in an AI page's address; anything unknown is dropped. */
export function aiSearch(exam: AiExam, search: Record<string, unknown>) {
  const profile = aiProfile(exam, String(search["subject"] ?? ""));
  const tool = AI_TOOLS.find((id) => id === search["tool"]);
  return {
    ...(profile ? { subject: profile.id } : {}),
    ...(tool ? { tool } : {}),
  } as { subject?: string; tool?: AiTool };
}
