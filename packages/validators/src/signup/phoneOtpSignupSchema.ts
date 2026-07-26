import { phoneIdentitySchema } from "../identity/phoneIdentitySchema.js";
import { userNameSchema } from "../common/userNameSchema.js";
import { otpSchema } from "../common/commonSchemas.js";

/**
 * PHONE_OTP signup represents the OTP
 * verification step, not the OTP request step.
 *
 * At this point:
 * - OTP has already been generated.
 * - OTP has already been delivered.
 * - User is submitting the OTP to
 *   complete account creation.
 */
export const phoneOtpSignupSchema = phoneIdentitySchema
  .merge(userNameSchema)
  .extend({
    otp: otpSchema,
  });
