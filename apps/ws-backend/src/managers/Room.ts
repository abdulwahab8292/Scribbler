import type { Participant } from "./Participant.js";

export type SocketId = string;
export type RoomId = string;

/**
 * Represents an active collaboration room.
 *
 * A room is a live collaboration session where multiple participants
 * can interact in real time over a shared whiteboard.
 */
export interface Room {
  /**
   * Unique identifier of the room.
   */
  id: RoomId;

  /**
   * Collection of active participants currently connected to the room.
   *
   * Each entry maps a {@link SocketId} to its corresponding {@link Participant}.
   *
   * We intentionally index this map by `SocketId` instead of `UserId`
   * because a socket represents a single WebSocket connection, not a user.
   * A user may establish multiple concurrent WebSocket connections
   * (for example, by opening the application in multiple browser tabs
   * or on different devices). Using `SocketId` guarantees that every
   * active connection is uniquely identifiable.
   */
  participants: Map<SocketId, Participant>;
}
