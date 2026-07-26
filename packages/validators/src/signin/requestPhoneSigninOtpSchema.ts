import { phoneIdentitySchema } from "../identity/phoneIdentitySchema.js";

/**
 * Request an OTP for signin.
 *
 * At this stage:
 * - User already has an account.
 * - We only need the phone number.
 *
 * Flow:
 * Phone Number
 *   ↓
 * Request OTP
 *   ↓
 * SMS OTP sent
 */
export const requestPhoneSigninOtpSchema = phoneIdentitySchema;
