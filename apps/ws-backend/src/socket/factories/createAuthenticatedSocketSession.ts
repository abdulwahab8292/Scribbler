import type { WebSocket } from "ws";

import type { UserId } from "@repo/shared-types";

import type { AuthenticatedSocketSession } from "../sessions/AuthenticatedSocketSession.js";

import { createBaseSocketSession } from "./createBaseSocketSession.js";

/**
 * Creates a new authenticated WebSocket session.
 *
 * The session is initialized from a base socket
 * session and associated with an authenticated user.
 */
export function createAuthenticatedSocketSession(
  ws: WebSocket,
  userId: UserId,
): AuthenticatedSocketSession {
  return {
    ...createBaseSocketSession(ws),

    kind: "authenticated",

    userId,
  };
}
