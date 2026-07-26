import { z } from "zod";
import { phoneNumberSchema } from "../common/commonSchemas.js";

export const phoneIdentitySchema = z.object({
  method: z.literal("PHONE_OTP"),
  phoneNumber: phoneNumberSchema,
});
