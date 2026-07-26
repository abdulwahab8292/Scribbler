import { otpSchema } from "../common/commonSchemas.js";
import { emailIdentitySchema } from "../identity/emailIdentitySchema.js";

export const emailOtpCredentialSchema = emailIdentitySchema.extend({
  otp: otpSchema,
});
