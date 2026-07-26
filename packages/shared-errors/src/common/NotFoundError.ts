import { AppError } from "../base/AppError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";
import { HttpStatus } from "../base/HttpStatus.js";

export class NotFoundError extends AppError {
  constructor(message: string) {
    super(message, HttpStatus.NOT_FOUND, ErrorCodes.COMMON.NOT_FOUND);
  }
}
