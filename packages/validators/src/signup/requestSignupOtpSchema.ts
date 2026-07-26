import { z } from "zod";

import { requestEmailSignupOtpSchema } from "./requestEmailSignupOtpSchema.js";
import { requestPhoneSignupOtpSchema } from "./requestPhoneSignupOtpSchema.js";

/**
 * Request OTP for signup.
 *
 * Supports:
 * - Email OTP
 * - Phone OTP
 *
 * This endpoint is responsible only for
 * generating and sending OTPs.
 *
 * User creation happens later during
 * signup verification.
 */
export const requestSignupOtpSchema = z.discriminatedUnion("method", [
  requestEmailSignupOtpSchema,
  requestPhoneSignupOtpSchema,
]);
