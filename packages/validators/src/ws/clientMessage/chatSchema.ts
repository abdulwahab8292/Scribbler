import { z } from "@repo/validators/zod";

export const chatSchema = z.object({
  roomId: z.uuid("Invalid room ID"),

  message: z
    .string()
    .trim()
    .min(1, "Message cannot be empty")
    .max(1000, "Message is too long"),
});
