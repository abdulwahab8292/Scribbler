import type { UserId } from "@repo/shared-types";
import type { BaseSocketSession } from "./BaseSocketSession.js";

/**
 * Represents a live WebSocket connection that has been
 * successfully authenticated.
 *
 * Authentication associates a verified user identity with
 * the underlying WebSocket connection, but does not imply
 * membership in any collaboration room.
 *
 * Room membership is represented separately by a Participant,
 * allowing the same authenticated user to participate in
 * different rooms through different WebSocket connections.
 */
export interface AuthenticatedSocketSession extends BaseSocketSession {
  /**
   * Discriminator used for control-flow type narrowing.
   */
  kind: "authenticated";

  /**
   * Unique identifier of the authenticated user.
   *
   * The identifier is extracted from a validated JWT and
   * converted into the domain-specific `UserId` branded type
   * before the session is created.
   *
   * Although the underlying runtime value is a string,
   * branding prevents it from being accidentally used where
   * another identifier (such as `RoomId` or `SocketId`) is
   * expected.
   */
  userId: UserId;
}
