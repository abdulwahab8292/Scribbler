import type { WebSocket } from "ws";

import { createSocketId } from "@repo/shared-types";

import type { BaseSocketSession } from "../sessions/BaseSocketSession.js";

/**
 * Creates the common portion shared by every
 * WebSocket session.
 *
 * Both authenticated and guest sessions build
 * upon this base session.
 */
export function createBaseSocketSession(ws: WebSocket): BaseSocketSession {
  return {
    socketId: createSocketId(),
    ws,
  };
}
