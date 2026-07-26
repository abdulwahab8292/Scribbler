import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "@repo/shared-errors";
/**
 * @import *Schema — Zod schemas (runtime objects) only.
 * Used to call .safeParse() at runtime to validate req.body.
 * Types (e.g. SignupInput) are inferred from these schemas via z.infer<>
 * and exist only at compile time — they cannot be used for runtime validation.
 */
import { requestOtpSchema } from "@repo/validators/requestOtpSchema";
import { signupSchema } from "@repo/validators/signupSchema";
import { signinSchema } from "@repo/validators/signinSchema";
import {
  requestAuthOtpService,
  signupService,
  signinService,
  getCurrentUserService,
} from "../services/authService.js";

/**
 * Auth Controllers
 *
 * Purpose:
 * Controllers act as the entry point for HTTP requests.
 *
 * Responsibilities:
 * - Read request data (body, params, query)
 * - Validate incoming data
 * - Call the appropriate service/business logic
 * - Convert service results into HTTP responses
 *
 * Controllers should NOT contain:
 * - Database queries
 * - Password hashing
 * - JWT generation
 * - Business rules
 *
 * Flow:
 * Route → Controller → Service → Repository → Prisma → Database
 */

/** Handles OTP requests for both signup and signin based on the purpose field. */
export const requestOtpController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const parsed = requestOtpSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid request",
      error: parsed.error.issues,
    });
  }

  try {
    await requestAuthOtpService(parsed.data);
    return res.status(200).json({ message: "OTP sent successfully" });
  } catch (error) {
    return next(error);
  }
};

/** Step 2 of signup: verify OTP, create user, return JWT. */
export const signupController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const parsed = signupSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid request",
      error: parsed.error.issues,
    });
  }

  try {
    const result = await signupService(parsed.data);
    return res.status(201).json({ message: "Account created", ...result });
  } catch (error) {
    return next(error);
  }
};

/** Step 2 of signin: verify OTP and return JWT. */
export const signinController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const parsed = signinSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Invalid request",
      error: parsed.error.issues,
    });
  }

  try {
    const result = await signinService(parsed.data);
    return res
      .status(200)
      .json({ message: "Signed in successfully", ...result });
  } catch (error) {
    return next(error);
  }
};

export const currentUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!req.userId) {
    return next(
      new UnauthorizedError("Authenticated user not found on request"),
    );
  }

  try {
    const user = await getCurrentUserService(req.userId);
    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
};
