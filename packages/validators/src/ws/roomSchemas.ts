import { z } from "@repo/validators/zod";

export const roomPasswordSchema = z
  .string()
  .min(6, "Password must be at least 6 characters")
  .max(20, "Password is too long");

export const roomInfoSchema = z.object({
  roomId: z.uuid(),
  name: z.string(),
});
