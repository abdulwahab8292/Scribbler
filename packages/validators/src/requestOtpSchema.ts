import { z } from "zod";
import { emailIdentitySchema } from "./identity/emailIdentitySchema.js";
import { phoneIdentitySchema } from "./identity/phoneIdentitySchema.js";

const purposeSchema = z.enum(["SIGNUP", "LOGIN"]);

/**
 * Unified OTP request schema for both signup and signin.
 * The purpose field tells the service whether to check
 * for an existing account (LOGIN) or the absence of one (SIGNUP).
 */
export const requestOtpSchema = z.discriminatedUnion("method", [
  emailIdentitySchema.extend({ purpose: purposeSchema }),
  phoneIdentitySchema.extend({ purpose: purposeSchema }),
]);
