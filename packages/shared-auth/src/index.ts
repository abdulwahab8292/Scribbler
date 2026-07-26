import jwt, {
  JwtPayload,
  JsonWebTokenError,
  TokenExpiredError,
  NotBeforeError,
} from "jsonwebtoken";

import { ExpiredTokenError, InvalidTokenError } from "@repo/shared-errors";

export interface AuthPayload extends JwtPayload {
  userId: string;
}

export function createToken(payload: AuthPayload, secret: string): string {
  return jwt.sign(payload, secret, {
    expiresIn: "1h",
  });
}

export function verifyToken(token: string, secret: string): AuthPayload {
  try {
    return jwt.verify(token, secret) as AuthPayload;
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
