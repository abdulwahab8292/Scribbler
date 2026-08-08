import type { AuthenticatedSocketSession } from "./AuthenticatedSocketSession.js";
import type { GuestSocketSession } from "./GuestSocketSession.js";

/**
 * Represents any active WebSocket session.
 *
 * A SocketSession may represent either:
 * - an authenticated user, or
 * - a guest connected through an invitation.
 *
 * The `kind` discriminator enables type-safe narrowing.
 */
export type SocketSession = AuthenticatedSocketSession | GuestSocketSession;
