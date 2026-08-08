/**
 * Validates and loads environment variables using Zod.
 * Throws if any required variable is missing or malformed.
 */

import { z } from "@repo/validators/zod";
import dotenv from "dotenv";

dotenv.config();

const envSchema = z.object({
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),

  SALT_ROUNDS: z.coerce
    .number()
    .int()
    .positive("SALT_ROUNDS must be a positive number"),

  PORT: z.coerce.number().int().positive("PORT must be a positive number"),

  DATABASE_URL: z.string().url("DATABASE_URL must be a valid database URL"),

  RESEND_API_KEY: z.string().min(1, "RESEND_API_KEY is required"),

  EMAIL_FROM: z.string().email("EMAIL_FROM must be a valid email address"),

  TWILIO_ACCOUNT_SID: z.string().min(1, "TWILIO_ACCOUNT_SID is required"),

  TWILIO_AUTH_TOKEN: z.string().min(1, "TWILIO_AUTH_TOKEN is required"),
});

export const envVariables = envSchema.parse(process.env);
