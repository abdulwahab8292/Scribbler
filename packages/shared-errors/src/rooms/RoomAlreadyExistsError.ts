import { AppError } from "../base/AppError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";
import { HttpStatus } from "../base/HttpStatus.js";

export class RoomAlreadyExistsError extends AppError {
  constructor(message: string = "Room already exists.") {
    super(message, HttpStatus.CONFLICT, ErrorCodes.ROOM.ALREADY_EXISTS);
  }
}
