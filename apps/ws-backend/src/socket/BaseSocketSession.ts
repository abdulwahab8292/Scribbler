import type { WebSocket } from "ws";
import type { RoomId, SocketId } from "../managers/Room.js";

/**
 * Represents a live WebSocket connection.
 *
 * This interface contains the properties shared by every
 * WebSocket connection, regardless of whether the client
 * is authenticated or connected as a guest.
 *
 * A single WebSocket connection may participate in at most
 * one collaboration room at a time.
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

  /**
   * Identifier of the collaboration room currently joined by
   * this WebSocket connection.
   *
   * Since one WebSocket connection may participate in at most
   * one room at a time, this property represents the active room
   * associated with the connection.
   *
   * A value of `null` indicates that the connection has not yet
   * joined any room.
   *
   * Note:
   * A user may still participate in multiple rooms by establishing
   * multiple WebSocket connections, each with its own
   * `SocketSession`.
   */
  currentRoomId: RoomId | null;
}
