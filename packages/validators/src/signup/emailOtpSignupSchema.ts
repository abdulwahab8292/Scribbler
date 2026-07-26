import { otpSchema } from "../common/commonSchemas.js";
import { userNameSchema } from "../common/userNameSchema.js";
import { emailIdentitySchema } from "../identity/emailIdentitySchema.js";

export const emailOtpSignupSchema = emailIdentitySchema
  .merge(userNameSchema)
  .extend({
    otp: otpSchema,
  });
