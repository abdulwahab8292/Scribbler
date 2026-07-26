import { z } from "@repo/validators/zod";
import { ClientMethod } from "./clientMethod.js";
import { createRoomSchema } from "./createRoomSchema.js";
import { joinRoomSchema } from "./joinRoomSchema.js";
import { chatSchema } from "./chatSchema.js";

export const clientMessageSchema = z.discriminatedUnion("method", [
  z.object({
    method: z.literal(ClientMethod.CREATE_ROOM),
    payload: createRoomSchema,
  }),

  z.object({
    method: z.literal(ClientMethod.JOIN_ROOM),
    payload: joinRoomSchema,
  }),

  z.object({
    method: z.literal(ClientMethod.CHAT_MESSAGE),
    payload: chatSchema,
  }),
]);
export type ClientMessage = z.infer<typeof clientMessageSchema>;
