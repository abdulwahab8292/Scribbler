import { z } from "@repo/validators/zod";
import { roomPasswordSchema } from "../roomSchemas.js";

export const createRoomSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Room name is required")
    .max(100, "Room name is too long"),

  password: roomPasswordSchema,
});
