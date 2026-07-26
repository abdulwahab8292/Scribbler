import { z } from "zod";

import { firstNameSchema, lastNameSchema } from "./commonSchemas.js";

/**
 * Reusable user name fields.
 *
 * Used by:
 * - Email password signup
 * - Phone password signup
 * - Phone OTP signup
 *
 * Purpose:
 * Avoid duplicating firstName and lastName
 * across multiple signup schemas.
 */
export const userNameSchema = z.object({
  firstName: firstNameSchema,
  lastName: lastNameSchema.optional(),
});
