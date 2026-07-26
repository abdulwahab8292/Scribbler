import { z } from "@repo/validators/zod";
import dotenv from "dotenv";

dotenv.config();
const envSchema = z.object({
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),
  SALT_ROUNDS: z.string().regex(/^\d+$/, "SALT_ROUNDS must be a number"),
  PORT: z.string().regex(/^\d+$/, "PORT must be a number"),
});
const parsedEnvSchema = envSchema.safeParse(process.env);
if (!parsedEnvSchema.success) {
  console.error("❌ Invalid or missing environment variables:");
  console.table(parsedEnvSchema.error.format());
  process.exit(1);
}
export const envVariables = {
  JWT_SECRET: parsedEnvSchema.data.JWT_SECRET,
  SALT_ROUNDS: parseInt(parsedEnvSchema.data.SALT_ROUNDS, 10),
  PORT: parseInt(parsedEnvSchema.data.PORT, 10),
};
