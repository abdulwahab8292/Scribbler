/**
 * Represents the role assigned to a participant within a collaboration room.
 *
 * Roles define a participant's identity and responsibilities within a room.
 * They are independent of permissions, which determine the specific actions
 * a participant is allowed to perform.
 *
 * Roles:
 * - owner      : Creator or current owner of the room.
 * - moderator  : Assists the owner in managing the room.
 * - participant: Registered user collaborating in the room.
 */
export type ParticipantRole = "owner" | "moderator" | "participant";
