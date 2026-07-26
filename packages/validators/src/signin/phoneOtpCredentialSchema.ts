import { z } from "zod";
import { phoneIdentitySchema } from "../identity/phoneIdentitySchema.js";
import { otpSchema } from "../common/commonSchemas.js";

export const phoneOtpCredentialSchema = phoneIdentitySchema.extend({
  otp: otpSchema,
});
