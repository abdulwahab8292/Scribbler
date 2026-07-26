import type { Room, RoomId, SocketId } from "./Room.js";

/**
 * Manages the lifecycle of all active collaboration rooms.
 *
 * Responsibilities:
 * - Create and delete rooms.
 * - Retrieve active rooms.
 * - Manage room participants.
 * - Maintain the in-memory collection of active rooms.
 *
 * This class serves as the single source of truth for every
 * active collaboration room on the WebSocket server.
 *
 * Note:
 * Rooms are stored entirely in memory. If the server restarts,
 * all active rooms and their participants are lost.
 */
export class RoomManager {
  /**
   * Stores every active collaboration room.
   *
   * Key   -> Room ID
   * Value -> Room
   */
  private readonly rooms = new Map<RoomId, Room>();

  /**
   * Maps each active socket connection to the room it has joined.
   *
   * This enables constant-time (O(1)) lookup of a participant's
   * current room without scanning every active room.
   *
   * Invariant:
   * A socket connection may belong to at most one room at a time.
   *
   * Key   -> Socket ID
   * Value -> Room ID
   */
  private readonly participantRooms = new Map<SocketId, RoomId>();
}

/**
 * Shared RoomManager instance used throughout the application.
 *
 * A WebSocket server maintains a single in-memory collection of
 * active rooms, so only one RoomManager instance should exist.
 */
export const roomManager = new RoomManager();
