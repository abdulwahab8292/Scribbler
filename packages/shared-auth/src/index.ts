import jwt, {
  JwtPayload,
  JsonWebTokenError,
  NotBeforeError,
  TokenExpiredError,
} from "jsonwebtoken";

import { toUserId, type UserId } from "@repo/shared-types";

import { ExpiredTokenError, InvalidTokenError } from "@repo/shared-errors";

/**
 * Raw JWT payload returned directly by jsonwebtoken.
 *
 * Since JWTs contain plain JSON, identifiers are represented
 * as primitive strings and have not yet been converted into
 * domain-specific branded types.
 */
interface RawAuthPayload extends JwtPayload {
  userId: string;
}

/**
 * Verified authentication payload used throughout the application.
 *
 * This payload is derived from RawAuthPayload after converting
 * primitive values into their corresponding domain types.
 */
export interface AuthPayload extends Omit<RawAuthPayload, "userId"> {
  userId: UserId;
}

/**
 * Creates a signed JWT.
 */
export function createToken(payload: AuthPayload, secret: string): string {
  return jwt.sign(payload, secret, {
    expiresIn: "1h",
  });
}

/**
 * Verifies a JWT and converts it into a domain-safe payload.
 */
export function verifyToken(token: string, secret: string): AuthPayload {
  try {
    const payload = jwt.verify(token, secret) as RawAuthPayload;

    return {
      ...payload,
      userId: toUserId(payload.userId),
    };
  } catch (error) {
    if (error instanceof TokenExpiredError) {
      throw new ExpiredTokenError();
    }

    if (error instanceof JsonWebTokenError || error instanceof NotBeforeError) {
      throw new InvalidTokenError();
    }

    throw error;
  }
}
