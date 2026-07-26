import { z } from "zod";
import { emailSchema } from "../common/commonSchemas.js";

export const emailIdentitySchema = z.object({
  method: z.literal("EMAIL_OTP"),
  email: emailSchema,
});
