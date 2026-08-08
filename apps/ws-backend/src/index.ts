import { WebSocketServer } from "ws";

import { envVariables } from "./config/env.js";
import { authenticateRequest } from "./auth/authenticateRequest.js";
import { handleSocketError } from "./errors/handleSocketError.js";
import { handleMessage } from "./handlers/handleMessage.js";

import { SocketManager } from "./socket/socketManager.js";
import { createAuthenticatedSocketSession } from "./socket/factories/createAuthenticatedSocketSession.js";

const wss = new WebSocketServer({
  port: envVariables.PORT,
});

const socketManager = new SocketManager();

wss.on("connection", (ws, request) => {
  console.log("Client connected");

  try {
    const payload = authenticateRequest(request);
    const session = createAuthenticatedSocketSession(ws, payload.userId);

    socketManager.addSession(session);

    ws.on("message", (data) => {
      handleMessage(session, data);
    });

    ws.on("close", () => {
      socketManager.removeSession(session.socketId);
      console.log("Client disconnected");
    });
  } catch (error) {
    handleSocketError(ws, error);
  }
});
