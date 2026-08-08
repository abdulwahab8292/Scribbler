import { clientMessageSchema } from "@repo/validators/ws/clientMessage";
import { InvalidMessageError } from "@repo/shared-errors";
import { ZodError } from "@repo/validators/zod";

/**
 * Validates an incoming WebSocket client message.
 *
 * Incoming JSON is considered untrusted until it has been
 * successfully validated against the client message schema.
 *
 * On success, this function returns a protocol-safe
 * ClientMessage that can be routed to the appropriate
 * message handler.
 *
 * Throws:
 * - InvalidMessageError if validation fails.
 */
export function validateClientMessage(message: unknown) {
  try {
    return clientMessageSchema.parse(message);
  } catch (error) {
    if (error instanceof ZodError) {
      throw new InvalidMessageError();
    }

    throw error;
  }
}
