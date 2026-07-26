import { z } from "@repo/validators/zod";
import { ServerErrorCode } from "./serverErrorCode.js";

export const errorSchema = z.object({
  code: z.enum(Object.values(ServerErrorCode) as [string, ...string[]]),
  message: z.string(),
});
