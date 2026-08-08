import type { SocketSession } from "../../socket/sessions/SocketSession.js";

import {
  type ClientMessage,
  ClientMethod,
} from "@repo/validators/ws/clientMessage";

export function messageRouter(
  session: SocketSession,
  message: ClientMessage,
): void {
  switch (message.method) {
    case ClientMethod.CREATE_ROOM:
      // handleCreateRoom(ws, message);
      break;

    case ClientMethod.JOIN_ROOM:
      // handleJoinRoom(ws, message);
      break;

    case ClientMethod.CHAT_MESSAGE:
      // handleChatMessage(ws, message);
      break;

    default:
      throw new Error("Unhandled client message.");
  }
}
