import { AppError } from "../base/AppError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";
import { HttpStatus } from "../base/HttpStatus.js";
export class InvalidTokenError extends AppError {
  constructor() {
    super(
      "Authentication token is invalid.",
      HttpStatus.UNAUTHORIZED,
      ErrorCodes.AUTH.INVALID_TOKEN,
    );
  }
}
