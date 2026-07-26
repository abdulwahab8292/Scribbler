import { SocketSession } from "./SocketSession.js";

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
  private readonly sessions = new Map<string, SocketSession>();

  /**
   * Registers a new session.
   */
  addSession(session: SocketSession): void {
    this.sessions.set(session.socketId, session);
  }

  /**
   * Removes a session.
   */
  removeSession(socketId: string): void {
    this.sessions.delete(socketId);
  }

  /**
   * Retrieves a session by socket id.
   */
  getSession(socketId: string): SocketSession | undefined {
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
