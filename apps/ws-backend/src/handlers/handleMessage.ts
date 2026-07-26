import { RawData, WebSocket } from "ws";
import { InvalidJsonError, InvalidMessageError } from "@repo/shared-errors";
import { clientMessageSchema } from "@repo/validators/ws/clientMessage";
import { ZodError } from "@repo/validators/zod";
// import { messageRouter } from "./messageRouter.js";

/**
 * Entry point for all incoming WebSocket messages.
 *
 * Responsibilities:
 * - Receive incoming messages.
 * - Decode the payload.
 * - Validate the message format.
 * - Route the message to the appropriate feature handler.
 */
export function handleMessage(ws: WebSocket, data: RawData): void {
  const rawMessage = data.toString();

  const message = parseJson(rawMessage);

  const validatedMessage = validateMessage(message);

  // messageRouter(ws, validatedMessage);
}

/**
 * Parses a raw JSON string into a JavaScript value.
 *
 * Throws:
 * - InvalidJsonError if the payload is not valid JSON.
 */
function parseJson(rawMessage: string): unknown {
  try {
    return JSON.parse(rawMessage);
  } catch {
    throw new InvalidJsonError();
  }
}

/**
 * Validates that the parsed message conforms to the
 * expected WebSocket client message schema.
 *
 * Throws:
 * - InvalidMessageError if schema validation fails.
 */
function validateMessage(message: unknown) {
  try {
    return clientMessageSchema.parse(message);
  } catch (error) {
    if (error instanceof ZodError) {
      throw new InvalidMessageError();
    }

    throw error;
  }
}
