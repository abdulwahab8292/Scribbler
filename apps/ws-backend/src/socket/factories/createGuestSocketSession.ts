import type { WebSocket } from "ws";

import type { EmailAddress, InvitationId } from "@repo/shared-types";

import type { GuestSocketSession } from "../sessions/GuestSocketSession.js";

import { createBaseSocketSession } from "./createBaseSocketSession.js";

/**
 * Creates a new guest WebSocket session.
 *
 * The session is initialized from a base socket
 * session and associated with a validated invitation.
 */
export function createGuestSocketSession(
  ws: WebSocket,
  invitationId: InvitationId,
  email: EmailAddress,
): GuestSocketSession {
  return {
    ...createBaseSocketSession(ws),

    kind: "guest",

    invitationId,

    email,
  };
}
