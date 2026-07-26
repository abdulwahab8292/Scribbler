import type { AuthPayload } from "@repo/shared-auth";
import type { BaseSocketSession } from "./BaseSocketSession.js";

/**
 * Represents a WebSocket session established by an authenticated user.
 */
export interface AuthenticatedSocketSession extends BaseSocketSession {
  /**
   * Discriminator used for control-flow type narrowing.
   */
  kind: "authenticated";

  /**
   * Identity of the authenticated user extracted from the JWT.
   */
  userId: string;
}
