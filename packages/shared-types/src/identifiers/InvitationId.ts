/**
 * Unique identifier of an invitation.
 *
 * An InvitationId uniquely identifies a room invitation
 * issued by the system.
 *
 * It is used to:
 * - Retrieve invitation details.
 * - Validate invitation links.
 * - Audit invitation usage.
 * - Associate guest sessions with the invitation that
 *   granted access.
 */
import { toBrand } from "../toBrand.js";
export type InvitationId = string & {
  readonly __brand: "InvitationId";
};

export function createInvitationId(): InvitationId {
  return toBrand<InvitationId>(crypto.randomUUID());
}

export function toInvitationId(value: string): InvitationId {
  return toBrand<InvitationId>(value);
}
