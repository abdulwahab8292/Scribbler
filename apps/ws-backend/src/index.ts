import { WebSocketServer } from "ws";
import { envVariables } from "./config/env.js";
import { authenticateRequest } from "./auth/authenticateRequest.js";
import { handleSocketError } from "./errors/handleSocketError.js";
import { randomUUID } from "crypto";
import { SocketManager } from "./socket/socketManager.js";
import { handleMessage } from "./handlers/handleMessage.js";
const wss = new WebSocketServer({
  port: envVariables.PORT,
});
const socketManager = new SocketManager();

wss.on("connection", (ws, request) => {
  console.log("Client connected");
  let socketId: string | undefined;
  try {
    const payload = authenticateRequest(request);

    socketId = randomUUID();

    socketManager.addSession({
      socketId,
      userId: payload.userId,
      ws,
      currentRoomId: null,
    });

    ws.on("message", (data) => {
      handleMessage(ws, data);
    });
  } catch (error) {
    handleSocketError(ws, error);
    return;
  }
  ws.on("close", () => {
    if (socketId) {
      socketManager.removeSession(socketId);
    }
    console.log("Client disconnected");
  });
});
