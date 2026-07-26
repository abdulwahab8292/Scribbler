import { phoneIdentitySchema } from "../identity/phoneIdentitySchema.js";

/**
 * Request an OTP for phone signup.
 *
 * At this stage:
 * - User does not have an OTP yet.
 * - We only need the destination phone number.
 *
 * Flow:
 * Phone Number
 *   ↓
 * Request OTP
 *   ↓
 * SMS OTP sent
 */
export const requestPhoneSignupOtpSchema = phoneIdentitySchema;
