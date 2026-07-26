import { IncomingMessage } from "http";
import { AuthPayload, verifyToken } from "@repo/shared-auth";
import { envVariables } from "../config/env.js";
import { MissingTokenError } from "@repo/shared-errors";

/**
 * Authenticates an incoming WebSocket connection request.
 *
 * Before a WebSocket connection is accepted, the client sends an
 * HTTP Upgrade request containing a JWT in the query parameters.
 * This function extracts and verifies that token, returning the
 * authenticated identity if the request is valid.
 *
 * Responsibilities:
 * - Extract the JWT from the connection request.
 * - Ensure a token is present.
 * - Delegate JWT verification to the shared authentication package.
 *
 * Returns:
 * - The authenticated identity (`AuthPayload`) extracted from the JWT.
 *
 * Throws:
 * - MissingTokenError if no token is provided.
 * - InvalidTokenError if the JWT is invalid.
 * - ExpiredTokenError if the JWT has expired.
 *
 * Exception Bubbling:
 * This function intentionally does not catch exceptions thrown by
 * `verifyToken()`. They are allowed to propagate to the WebSocket
 * server, which is responsible for rejecting the connection and
 * sending an appropriate close frame or error response.
 */
export function authenticateRequest(request: IncomingMessage): AuthPayload {
  const url = new URL(request.url!, "http://localhost");

  const token = url.searchParams.get("token");

  if (!token) {
    throw new MissingTokenError();
  }

  return verifyToken(token, envVariables.JWT_SECRET);
}
