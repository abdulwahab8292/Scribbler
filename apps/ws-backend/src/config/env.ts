import { z } from "@repo/validators/zod";
import dotenv from "dotenv";

dotenv.config();

const envSchema = z.object({
  DATABASE_URL: z.string().url("DATABASE_URL must be a valid database URL"),

  PORT: z.coerce.number().int().positive("PORT must be a positive number"),
});

export const envVariables = envSchema.parse(process.env);
