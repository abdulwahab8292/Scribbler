import { NextFunction, Request, Response } from "express";
import { verifyToken } from "@repo/shared-auth";
import { envVariables } from "../config/env.js";
import { UnauthorizedError } from "@repo/shared-errors";

/**
 * @notice Authenticates incoming requests using a JWT Bearer token.
 * @dev
 *  - Extracts the token from the Authorization header.
 *  - Verifies the token using the application's JWT secret.
 *  - Attaches the decoded userId to the request object.
 *  - Rejects requests with missing, malformed, invalid, or expired tokens.
 *
 * Expected header format:
 * Authorization: Bearer <token>
 *
 * @param req The Express request object containing headers and request data.
 * @param res The Express response object used to send authentication errors.
 * @param next Express callback that passes control to the next middleware or route handler.
 *
 * @returns void
 *
 * @custom:error 401 Missing or malformed token.
 * @custom:error 401 Token missing.
 * @custom:error 401 Invalid or expired token.
 */
export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const authHeader = req.headers.authorization;

  if (typeof authHeader !== "string" || !authHeader.startsWith("Bearer ")) {
    return next(new UnauthorizedError("Missing or malformed token"));
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return next(new UnauthorizedError("Token missing"));
  }

  const decoded = verifyToken(token, envVariables.JWT_SECRET);

  if (!decoded) {
    return next(new UnauthorizedError("Invalid or expired token"));
  }

  req.userId = decoded.userId;
  next();
}
