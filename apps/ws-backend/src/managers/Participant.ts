import type { SocketSession } from "../socket/sessions/SocketSession.js";
import type { ParticipantPermissions } from "./ParticipantPermissions.js";
import type { ParticipantRole } from "./ParticipantRole.js";

/**
 * Represents a participant in a collaboration room.
 *
 * A participant is a room-specific representation of an active
 * WebSocket connection. It combines the connection information
 * with the permissions granted within that room.
 *
 * A participant exists only while the associated SocketSession
 * is a member of a room.
 */
export interface Participant {
  /**
   * Active WebSocket session associated with this participant.
   */
  session: SocketSession;

  /**
   * Permissions granted to this participant within the room.
   *
   * These permissions are scoped to the current room and may differ
   * across rooms even for the same user.
   */
  permissions: ParticipantPermissions;
  /**
   * Role assigned to this participant within the room.
   *
   * The role determines the participant's responsibilities and
   * high-level privileges, such as room ownership or moderation.
   *
   * Note:
   * A role is different from permissions. Multiple roles may share
   * similar permissions, while certain capabilities (such as deleting
   * a room or transferring ownership) are determined exclusively by
   * the participant's role.
   */
  role: ParticipantRole;
}
