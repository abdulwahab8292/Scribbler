/**
 * Uniquely identifies an active WebSocket connection.
 *
 * A SocketId represents a connection, not a user.
 * A single user may establish multiple concurrent
 * WebSocket connections, each with its own SocketId.
 */
export type SocketId = string;
