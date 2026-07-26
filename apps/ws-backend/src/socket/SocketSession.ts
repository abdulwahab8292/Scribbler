import { WebSocket } from "ws";
import type { RoomId } from "../managers/Room.js";

/**
 * Represents one authenticated WebSocket connection.
 *
 * A user may have multiple SocketSessions
 * (multiple browser tabs/devices).
 */
export interface SocketSession {
  socketId: string;

  userId: string;

  ws: WebSocket;
  //null -> user is not in any room
  /**
   * Identifier of the room the connection is currently participating in.
   *
   * A value of `null` indicates that the connection is not participating
   * in any collaboration room.
   *
   * Invariant:
   * A single WebSocket connection may belong to at most one room at a time.
   */
  currentRoomId: RoomId | null;
}
