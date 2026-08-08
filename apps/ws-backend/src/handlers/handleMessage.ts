import { RawData } from "ws";
import { validateClientMessage } from "./pipeline/validateClientMessage.js";
import { SocketSession } from "../socket/sessions/SocketSession.js";
import { parseJson } from "./pipeline/parseJson.js";
import { messageRouter } from "./routing/messageRouter.js";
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
export function handleMessage(session: SocketSession, data: RawData): void {
  const rawMessage = data.toString();

  const message = parseJson(rawMessage);

  const clientMessage = validateClientMessage(message);

  messageRouter(session, clientMessage);
}
