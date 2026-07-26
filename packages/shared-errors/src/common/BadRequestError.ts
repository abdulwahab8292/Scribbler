import { AppError } from "../base/AppError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";
import { HttpStatus } from "../base/HttpStatus.js";

export class BadRequestError extends AppError {
  constructor(
    message = "Bad request.",
    code: string = ErrorCodes.COMMON.BAD_REQUEST,
  ) {
    super(message, HttpStatus.BAD_REQUEST, code);
  }
}
