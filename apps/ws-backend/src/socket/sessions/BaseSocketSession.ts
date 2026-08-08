import type { WebSocket } from "ws";
import type { SocketId } from "@repo/shared-types";

/**
 * Represents a live WebSocket connection.
 *
 * This interface contains the properties shared by every
 * WebSocket connection, regardless of whether the client
 * is authenticated or connected as a guest.
 *
 * A SocketSession represents only the lifetime of a network
 * connection. It does not contain room-specific state.
 *
 * Room membership is represented by a Participant, which is
 * created when a SocketSession joins a collaboration room.
 */
export interface BaseSocketSession {
  /**
   * Unique identifier of this WebSocket connection.
   */
  socketId: SocketId;

  /**
   * Underlying WebSocket connection.
   */
  ws: WebSocket;
}
