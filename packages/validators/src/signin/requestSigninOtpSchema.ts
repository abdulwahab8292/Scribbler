import { z } from "zod";

import { requestEmailSigninOtpSchema } from "./requestEmailSigninOtpSchema.js";
import { requestPhoneSigninOtpSchema } from "./requestPhoneSigninOtpSchema.js";

/**
 * Request OTP for signin.
 *
 * Supports:
 * - Email OTP
 * - Phone OTP
 *
 * This endpoint only generates and sends OTPs.
 *
 * Authentication happens later when the
 * user submits the received OTP.
 */
export const requestSigninOtpSchema = z.discriminatedUnion("method", [
  requestEmailSigninOtpSchema,
  requestPhoneSigninOtpSchema,
]);
