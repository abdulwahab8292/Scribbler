import { SocketSession } from "./sessions/SocketSession.js";
import type { SocketId } from "@repo/shared-types";
export class SocketManager {
  /**
   * Stores all active WebSocket sessions.
   *
   * Key:
   * - socketId
   *
   * Value:
   * - SocketSession
   */
  private readonly sessions = new Map<SocketId, SocketSession>();

  /**
   * Registers a new session.
   */
  addSession(session: SocketSession): void {
    this.sessions.set(session.socketId, session);
  }

  /**
   * Removes a session.
   */
  removeSession(socketId: SocketId): void {
    this.sessions.delete(socketId);
  }

  /**
   * Retrieves a session by socket id.
   */
  getSession(socketId: SocketId): SocketSession | undefined {
    return this.sessions.get(socketId);
  }

  /**
   * Returns all active sessions.
   */
  getSessions(): SocketSession[] {
    return Array.from(this.sessions.values());
  }

  /**
   * Returns the number of active sessions.
   */
  getSessionCount(): number {
    return this.sessions.size;
  }
}
