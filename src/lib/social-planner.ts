import { z } from "zod";
export const SOCIAL_PLATFORMS = [
  "Instagram",
  "TikTok",
  "YouTube",
  "Facebook",
  "LinkedIn",
  "Other",
] as const;
export const socialAccountSchema = z.object({
  platform: z.enum(SOCIAL_PLATFORMS),
  display_name: z.string().trim().min(1).max(100),
  profile_url: z
    .string()
    .trim()
    .url()
    .max(2000)
    .refine((value) => {
      try {
        const url = new URL(value);
        return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
      } catch {
        return false;
      }
    }, "Use a public http or https profile URL without login details."),
  audience: z.string().trim().max(1000),
  voice: z.string().trim().max(1000),
  goal: z.string().trim().max(1000),
});
export type SocialAccountInput = z.infer<typeof socialAccountSchema>;
export type SocialAccount = SocialAccountInput & { id: string; teacher_id: string };
export const socialPlanSchema = z
  .object({
    title: z.string().min(3).max(150),
    strategy: z.string().min(5).max(2000),
    recommendations: z.array(z.string().min(5).max(500)).min(2).max(6),
    posts: z
      .array(
        z.object({
          day: z.number().int().min(1).max(7),
          format: z.enum(["Image", "Carousel", "Short video", "Text"]),
          hook: z.string().min(3).max(200),
          caption: z.string().min(10).max(2200),
          visual: z.string().min(5).max(1500),
          callToAction: z.string().min(3).max(300),
          hashtags: z.array(z.string().max(60)).max(10),
        }),
      )
      .min(3)
      .max(7),
  })
  .refine(
    (plan) => new Set(plan.posts.map((post) => post.day)).size === plan.posts.length,
    "Use a distinct day for each post.",
  );
export type SocialPlanContent = z.infer<typeof socialPlanSchema>;
export type SocialPlan = {
  id: string;
  account_id: string;
  title: string;
  content: SocialPlanContent;
  status: "draft" | "used";
  created_at: string;
};
export function socialPostText(post: SocialPlanContent["posts"][number]) {
  return [
    post.hook,
    post.caption,
    post.callToAction,
    post.hashtags.map((tag) => `#${tag.replace(/^#+/, "").replace(/\s+/g, "")}`).join(" "),
  ]
    .filter(Boolean)
    .join("\n\n");
}
