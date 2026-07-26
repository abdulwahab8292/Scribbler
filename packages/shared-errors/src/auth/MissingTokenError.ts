import { AppError } from "../base/AppError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";
import { HttpStatus } from "../base/HttpStatus.js";
export class MissingTokenError extends AppError {
  constructor() {
    super(
      "Authentication token is missing.",
      HttpStatus.UNAUTHORIZED,
      ErrorCodes.AUTH.TOKEN_MISSING,
    );
  }
}
