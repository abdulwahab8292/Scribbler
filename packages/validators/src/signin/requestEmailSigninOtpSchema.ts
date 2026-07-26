import { emailIdentitySchema } from "../identity/emailIdentitySchema.js";

/**
 * Request an OTP for signin.
 *
 * At this stage:
 * - User already has an account.
 * - We only need the email address.
 *
 * Flow:
 * Email
 *   ↓
 * Request OTP
 *   ↓
 * Email OTP sent
 */
export const requestEmailSigninOtpSchema = emailIdentitySchema;
