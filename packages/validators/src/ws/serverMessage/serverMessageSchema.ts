import { z } from "@repo/validators/zod";

import { ServerMethod } from "./serverMethod.js";

import { roomCreatedSchema } from "./roomCreatedSchema.js";
import { roomJoinedSchema } from "./roomJoinedSchema.js";
import { chatReceivedSchema } from "./chatReceivedSchema.js";
import { errorSchema } from "./errorSchema.js";

export const serverMessageSchema = z.discriminatedUnion("method", [
  z.object({
    method: z.literal(ServerMethod.ROOM_CREATED),
    payload: roomCreatedSchema,
  }),

  z.object({
    method: z.literal(ServerMethod.ROOM_JOINED),
    payload: roomJoinedSchema,
  }),

  z.object({
    method: z.literal(ServerMethod.CHAT_RECEIVED),
    payload: chatReceivedSchema,
  }),

  z.object({
    method: z.literal(ServerMethod.ERROR),
    payload: errorSchema,
  }),
]);
