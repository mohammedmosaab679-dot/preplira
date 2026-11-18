import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const credentials = {
  username: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9._]{3,20}$/),
  password: z.string().min(8).max(128),
};

const requestSchema = z.discriminatedUnion("mode", [
  z.object({ mode: z.literal("login"), ...credentials }),
  z.object({
    mode: z.literal("signup"),
    ...credentials,
    displayName: z.string().trim().min(1).max(80),
    country: z.string().trim().min(1).max(60),
    accountType: z.enum(["student", "teacher"]),
  }),
]);

export type UsernamePasswordRequest = z.infer<typeof requestSchema>;

export const usernamePassword = createServerFn({ method: "POST" })
  .validator((data: unknown) => requestSchema.parse(data))
  .handler(async ({ data }) => {
    const { authenticateUsername } = await import("./username-password.server");
    return authenticateUsername(data);
  });
