/**
 * Generates a cryptographically secure
 * numeric OTP.
 *
 * Default length: 6 digits.
 */
import { randomInt } from "crypto";

export function generateOtp(length: number = 6): string {
  const min = 10 ** (length - 1);
  const max = 10 ** length;

  return randomInt(min, max).toString();
}
