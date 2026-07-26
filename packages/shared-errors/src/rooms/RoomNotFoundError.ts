import { AppError } from "../base/AppError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";
import { HttpStatus } from "../base/HttpStatus.js";

export class RoomNotFoundError extends AppError {
  constructor(message: string = "Room not found.") {
    super(message, HttpStatus.NOT_FOUND, ErrorCodes.ROOM.NOT_FOUND);
  }
}
