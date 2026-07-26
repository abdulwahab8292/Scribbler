import { z } from "zod";

import { emailOtpCredentialSchema } from "./emailOtpCredentialSchema.js";
import { phoneOtpCredentialSchema } from "./phoneOtpCredentialSchema.js";

export const credentialsSchema = z.discriminatedUnion("method", [
  emailOtpCredentialSchema,
  phoneOtpCredentialSchema,
]);
