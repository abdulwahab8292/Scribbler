import { createPrismaClient } from "@repo/db";
import { envVariables } from "./env.js";

export const prisma = createPrismaClient(envVariables.DATABASE_URL);
