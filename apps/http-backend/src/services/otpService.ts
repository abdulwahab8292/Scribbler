/**
 * OTP Service
 *
 * Purpose:
 * Encapsulates all OTP-related business logic.
 *
 * Responsibilities:
 * - Generate OTPs
 * - Hash OTPs
 * - Store OTPs
 * - Send OTPs
 * - Verify OTPs
 * - Delete OTPs after successful verification
 *
 * Does NOT:
 * - Create users
 * - Generate JWTs
 * - Handle signup/signin logic
 *
 * Flow:
 * Auth Service → OTP Service → Repository
 */

import { VerificationCodeType, VerificationPurpose } from "@repo/db";

import {
  upsertVerificationCode,
  findVerificationCode,
  deleteVerificationCode,
} from "../repositories/verificationCodeRepository.js";

import { generateOtp } from "../utils/otp.js";
import { hashValue, compareHash } from "../utils/hash.js";

import { sendOtpEmail } from "../utils/email.js";
import { sendOtpSms } from "../utils/sms.js";
import { NotFoundError, BadRequestError } from "@repo/shared-errors";

const OTP_TTL_MS = 10 * 60 * 1000;

/**
 * Generates, stores and delivers an OTP.
 */
export async function requestOtp({
  recipient,
  type,
  purpose,
}: {
  recipient: string;
  type: VerificationCodeType;
  purpose: VerificationPurpose;
}) {
  const otp = generateOtp();

  const codeHash = await hashValue(otp);

  await upsertVerificationCode({
    recipient,
    codeHash,
    type,
    purpose,
    expiresAt: new Date(Date.now() + OTP_TTL_MS),
  });

  switch (type) {
    case VerificationCodeType.EMAIL:
      await sendOtpEmail(recipient, otp);
      break;

    case VerificationCodeType.PHONE:
      await sendOtpSms(recipient, otp);
      break;
  }

  return {
    message: "OTP sent successfully",
  };
}

/**
 * Verifies an OTP.
 *
 * Throws if:
 * - OTP record does not exist
 * - OTP expired
 * - OTP is invalid
 *
 * Deletes the OTP record after successful
 * verification to prevent reuse.
 */
export async function verifyOtp({
  recipient,
  otp,
  purpose,
}: {
  recipient: string;
  otp: string;
  purpose: VerificationPurpose;
}) {
  const verificationCode = await findVerificationCode(recipient, purpose);

  if (!verificationCode) {
    throw new NotFoundError("Verification code not found");
  }

  if (verificationCode.expiresAt.getTime() < Date.now()) {
    throw new BadRequestError("Verification code expired");
  }

  const isValidOtp = await compareHash(otp, verificationCode.codeHash);

  if (!isValidOtp) {
    throw new BadRequestError("Invalid OTP");
  }

  await deleteVerificationCode(recipient, purpose);
}
