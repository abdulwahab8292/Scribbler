import { z } from "@repo/validators/zod";

export const chatReceivedSchema = z.object({
  roomId: z.uuid(),

  userId: z.uuid(),

  username: z.string().trim().min(1),

  message: z.string().trim().min(1).max(1000),

  createdAt: z.iso.datetime(),
});
