import { AppError } from "../base/AppError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";
import { HttpStatus } from "../base/HttpStatus.js";

export class RoomFullError extends AppError {
  constructor(message: string = "Room is full.") {
    super(message, HttpStatus.FORBIDDEN, ErrorCodes.ROOM.FULL);
  }
}
