/**
 * Auth Service
 *
 * Purpose:
 * Contains authentication and user onboarding
 * business logic.
 *
 * Flow:
 * Controller → Service → Repository
 */
import { createToken } from "@repo/shared-auth";
import type {
  RequestOtpInput,
  SignupInput,
  SigninInput,
} from "@repo/validators/types";
import {
  findUserByEmail,
  findUserByPhoneNumber,
  createUser,
  findUserById,
} from "../repositories/userRepository.js";
import { VerificationCodeType, VerificationPurpose } from "@repo/db";
import { requestOtp, verifyOtp } from "./otpService.js";
import { envVariables } from "../config/env.js";
import { ConflictError, NotFoundError } from "@repo/shared-errors";

export async function requestAuthOtpService(data: RequestOtpInput) {
  switch (data.method) {
    case "EMAIL_OTP": {
      if (data.purpose === "SIGNUP") {
        const existingUser = await findUserByEmail(data.email);
        if (existingUser) throw new ConflictError("Email already registered");
      } else {
        const user = await findUserByEmail(data.email);
        if (!user) throw new NotFoundError("No account found with this email");
      }

      await requestOtp({
        recipient: data.email,
        type: VerificationCodeType.EMAIL,
        purpose: data.purpose,
      });
      break;
    }

    case "PHONE_OTP": {
      if (data.purpose === "SIGNUP") {
        const existingUser = await findUserByPhoneNumber(data.phoneNumber);
        if (existingUser)
          throw new ConflictError("Phone number already registered");
      } else {
        const user = await findUserByPhoneNumber(data.phoneNumber);
        if (!user)
          throw new NotFoundError("No account found with this phone number");
      }

      await requestOtp({
        recipient: data.phoneNumber,
        type: VerificationCodeType.PHONE,
        purpose: data.purpose,
      });
      break;
    }
  }
}

/**
 * Verifies OTP, creates the user, and returns a signed JWT.
 */
export async function signupService(data: SignupInput) {
  switch (data.method) {
    case "EMAIL_OTP": {
      await verifyOtp({
        recipient: data.email,
        otp: data.otp,
        purpose: VerificationPurpose.SIGNUP,
      });
      const existingUser = await findUserByEmail(data.email);
      if (existingUser) {
        throw new ConflictError("Email already registered");
      }
      const user = await createUser({
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        emailVerifiedAt: new Date(),
      });

      return { token: signToken(user.id) };
    }

    case "PHONE_OTP": {
      await verifyOtp({
        recipient: data.phoneNumber,
        otp: data.otp,
        purpose: VerificationPurpose.SIGNUP,
      });
      const existingUser = await findUserByPhoneNumber(data.phoneNumber);
      if (existingUser) {
        throw new ConflictError("Phone number already registered");
      }
      const user = await createUser({
        phoneNumber: data.phoneNumber,
        firstName: data.firstName,
        lastName: data.lastName,
        phoneVerifiedAt: new Date(),
      });

      return { token: signToken(user.id) };
    }
  }
}

/**
 * Verifies OTP and returns a signed JWT.
 */
export async function signinService(data: SigninInput) {
  switch (data.method) {
    case "EMAIL_OTP": {
      const user = await findUserByEmail(data.email);
      if (!user) {
        throw new NotFoundError("No account found with this email");
      }

      await verifyOtp({
        recipient: data.email,
        otp: data.otp,
        purpose: VerificationPurpose.LOGIN,
      });

      return { token: signToken(user.id) };
    }

    case "PHONE_OTP": {
      const user = await findUserByPhoneNumber(data.phoneNumber);
      if (!user) {
        throw new NotFoundError("No account found with this phone number");
      }

      await verifyOtp({
        recipient: data.phoneNumber,
        otp: data.otp,
        purpose: VerificationPurpose.LOGIN,
      });

      return { token: signToken(user.id) };
    }
  }
}

export async function getCurrentUserService(userId: string) {
  const user = await findUserById(userId);
  if (!user) {
    throw new NotFoundError("User not found");
  }
  return user;
}
/**
 * Creates an authentication token for a user.
 *
 * Purpose:
 * Centralize JWT creation for the Auth Service.
 *
 * Why not call createToken() directly?
 * - Keeps JWT payload construction in one place
 * - Makes future changes easier (e.g. adding roles)
 * - Prevents JWT implementation details from leaking
 *   throughout the service layer
 *
 * Current Payload:
 * - userId
 *
 * Future Payloads may include:
 * - role
 * - permissions
 * - tenantId
 */

function signToken(userId: string) {
  return createToken({ userId }, envVariables.JWT_SECRET);
}
