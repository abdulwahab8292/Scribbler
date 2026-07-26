import { AppError } from "../base/AppError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";
import { HttpStatus } from "../base/HttpStatus.js";

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized.") {
    super(message, HttpStatus.UNAUTHORIZED, ErrorCodes.COMMON.UNAUTHORIZED);
  }
}
