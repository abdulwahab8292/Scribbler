/**
 * Verification Code Repository
 *
 * Purpose:
 * Encapsulates all database operations related to
 * verification codes (OTP).
 *
 * Responsibilities:
 * - Create verification codes
 * - Find verification codes
 * - Delete verification codes
 * - Update verification code metadata
 *
 * Repositories should NOT contain:
 * - OTP generation
 * - OTP verification rules
 * - Expiry checks
 * - Business logic
 *
 * Flow:
 * Service → Repository → Prisma → Database
 */
import { prisma } from "../config/prisma.js";
import { Prisma, VerificationPurpose } from "@repo/db";

// export async function createVerificationCode(
//   data: Prisma.VerificationCodeCreateInput,
// ) {
//   return prisma.verificationCode.create({
//     data,
//   });
// }

export async function findVerificationCode(
  // recipient can be either email or phone number
  recipient: string,
  purpose: VerificationPurpose,
) {
  return prisma.verificationCode.findUnique({
    where: {
      recipient_purpose: {
        recipient,
        purpose,
      },
    },
  });
}

export async function upsertVerificationCode(
  data: Prisma.VerificationCodeCreateInput,
) {
  return prisma.verificationCode.upsert({
    where: {
      recipient_purpose: {
        recipient: data.recipient,
        purpose: data.purpose,
      },
    },
    create: data,
    update: {
      codeHash: data.codeHash,
      expiresAt: data.expiresAt,
      attemptCount: 0,
    },
  });
}

export async function deleteVerificationCode(
  recipient: string,
  purpose: VerificationPurpose,
) {
  return prisma.verificationCode.delete({
    where: {
      recipient_purpose: {
        recipient,
        purpose,
      },
    },
  });
}
