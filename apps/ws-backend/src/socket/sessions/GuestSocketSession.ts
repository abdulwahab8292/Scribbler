import type { EmailAddress, InvitationId } from "@repo/shared-types";

import type { BaseSocketSession } from "./BaseSocketSession.js";

/**
 * Represents a live WebSocket connection established by
 * an invited guest.
 *
 * A guest session is created only after the invitation
 * has been successfully validated.
 *
 * Unlike authenticated sessions, a guest is identified
 * by the invitation that granted access rather than by
 * a registered user account.
 */
export interface GuestSocketSession extends BaseSocketSession {
  /**
   * Discriminator used for control-flow type narrowing.
   */
  kind: "guest";

  /**
   * Invitation through which the guest gained access.
   */
  invitationId: InvitationId;

  /**
   * Verified email address associated with the invitation.
   */
  email: EmailAddress;
}
