import { WebSocket } from "ws";
import { AppError } from "@repo/shared-errors";

/**
 * Converts application errors into WebSocket responses.
 *
 * Responsibilities:
 * - Send a structured error message to the client.
 * - Close the socket with an appropriate WebSocket close code.
 * - Log unexpected server errors.
 *
 * Known application errors are intentionally exposed using their
 * public error code and message.
 *
 * Unknown errors are treated as internal server errors and are not
 * exposed to the client.
 */
export function handleSocketError(ws: WebSocket, error: unknown): void {
  if (error instanceof AppError) {
    ws.send(
      JSON.stringify({
        type: "ERROR",
        code: error.code,
        message: error.message,
      }),
    );

    ws.close(1008, error.message);
    return;
  }

  console.error(error);

  ws.send(
    JSON.stringify({
      type: "ERROR",
      code: "INTERNAL_SERVER_ERROR",
      message: "An unexpected error occurred.",
    }),
  );

  ws.close(1011, "Internal Server Error");
}
