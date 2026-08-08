import type { ClientMessage } from "@repo/validators/ws/clientMessage";
import { ClientMethod } from "@repo/validators/ws/clientMessage";
import { AuthenticatedSocketSession } from "../../socket/sessions/AuthenticatedSocketSession.js";

type createRoomMessage = Extract<
  ClientMessage,
  { method: ClientMethod.CREATE_ROOM }
>;
export function handleCreateRoom(
  session: AuthenticatedSocketSession,
  message: createRoomMessage,
): void {
  // Implement the logic to handle room creation here.
  // This may involve validating the message, creating a new room,
  // and sending a response back to the client.
}
