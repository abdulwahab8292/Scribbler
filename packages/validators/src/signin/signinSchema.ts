/**
 * Signin requires users to prove ownership
 * of their email or phone number using an OTP.
 *
 * Therefore signin inputs are identical to
 * authentication credentials.
 */
import { credentialsSchema } from "./credentialsSchema.js";

export const signinSchema = credentialsSchema;
