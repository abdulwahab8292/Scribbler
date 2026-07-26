import { phoneOtpSignupSchema } from "./phoneOtpSignupSchema.js";
import { emailOtpSignupSchema } from "./emailOtpSignupSchema.js";
import { z } from "zod";

export const signupSchema = z.discriminatedUnion("method", [
  phoneOtpSignupSchema,
  emailOtpSignupSchema,
]);
