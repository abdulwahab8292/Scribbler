import { emailIdentitySchema } from "../identity/emailIdentitySchema.js";

/**
 * Request an OTP for email signup.
 *
 * At this stage:
 * - User does not have an OTP yet.
 * - We only need to know where to send it.
 *
 * Flow:
 * Email
 *   ↓
 * Request OTP
 *   ↓
 * Email OTP sent
 */
export const requestEmailSignupOtpSchema = emailIdentitySchema;
