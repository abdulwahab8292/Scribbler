import bcrypt from "bcrypt";
import { envVariables } from "../config/env.js";

/**
 * Reads the bcrypt salt rounds from environment variables.
 * Falls back to 10 if not set.
 *
 * Why:
 * - Keeps hashing strength configurable per environment
 * - Avoids hardcoding values in code
 * - Ensures SALT_ROUNDS is always a number (not a string)
 *
 * Example:
 *   .env → SALT_ROUNDS=12
 *   Result → SALT_ROUNDS === 12
 */
const SALT_ROUNDS = envVariables.SALT_ROUNDS;

/**
 * Hashes a plain password using bcrypt and configured salt rounds.
 * @param pswd - The plain text password to hash
 * @returns A hashed password string
 */
export const hashValue = async (pswd: string): Promise<string> => {
  return await bcrypt.hash(pswd, SALT_ROUNDS);
};

/**
 * Compares a plain password with a hashed password.
 * @param plain - The plain password input
 * @param hashed - The stored hashed password
 * @returns True if they match, false otherwise
 */
export const compareHash = async (
  plain: string,
  hashed: string,
): Promise<boolean> => {
  return await bcrypt.compare(plain, hashed);
};
