import { toBrand } from "../toBrand.js";
/**
 * Uniquely identifies an active WebSocket connection.
 *
 * A SocketId represents a connection, not a user.
 * A single user may establish multiple concurrent
 * WebSocket connections, each with its own SocketId.
 */
export type SocketId = string & {
  readonly __brand: "SocketId";
};

export function createSocketId(): SocketId {
  return toBrand<SocketId>(crypto.randomUUID());
}

export function toSocketId(value: string): SocketId {
  return toBrand<SocketId>(value);
}
