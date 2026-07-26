import { AppError } from "../base/AppError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";
import { HttpStatus } from "../base/HttpStatus.js";

export class RoomBannedError extends AppError {
  constructor(message: string = "You are banned from this room.") {
    super(message, HttpStatus.FORBIDDEN, ErrorCodes.ROOM.BANNED);
  }
}
