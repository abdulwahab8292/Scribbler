/**
 * Validates and loads environment variables using Zod.
 * Throws if any required variable is missing or malformed.
 */

import { z } from "@repo/validators/zod";
import dotenv from "dotenv";
dotenv.config();

const envSchema = z.object({
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),
  SALT_ROUNDS: z.string().regex(/^\d+$/, "SALT_ROUNDS must be a number"),
  PORT: z.string().regex(/^\d+$/, "PORT must be a number"),
  DATABASE_URL: z.string().url("DATABASE_URL must be a valid database URL"),
  RESEND_API_KEY: z.string().min(1, "RESEND_API_KEY is required"),
  EMAIL_FROM: z.string().email("EMAIL_FROM must be a valid email address"),
  TWILIO_ACCOUNT_SID: z.string().min(1, "TWILIO_ACCOUNT_SID is required"),
  TWILIO_AUTH_TOKEN: z.string().min(1, "TWILIO_AUTH_TOKEN is required"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid or missing environment variables:");
  console.table(parsed.error.format());
  process.exit(1);
}

export const envVariables = {
  JWT_SECRET: parsed.data.JWT_SECRET,
  SALT_ROUNDS: parseInt(parsed.data.SALT_ROUNDS, 10),
  PORT: parseInt(parsed.data.PORT, 10),
  DATABASE_URL: parsed.data.DATABASE_URL,
  RESEND_API_KEY: parsed.data.RESEND_API_KEY,
  EMAIL_FROM: parsed.data.EMAIL_FROM,
  TWILIO_ACCOUNT_SID: parsed.data.TWILIO_ACCOUNT_SID,
  TWILIO_AUTH_TOKEN: parsed.data.TWILIO_AUTH_TOKEN,
};
