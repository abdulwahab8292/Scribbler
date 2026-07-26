import { z } from "@repo/validators/zod";
import { roomPasswordSchema } from "../roomSchemas.js";

export const joinRoomSchema = z.object({
  roomId: z.uuid("Invalid room ID"),

  password: roomPasswordSchema,
});
