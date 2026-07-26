import { AppError } from "../base/AppError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";
import { HttpStatus } from "../base/HttpStatus.js";
export class ExpiredTokenError extends AppError {
  constructor() {
    super(
      "Authentication token has expired.",
      HttpStatus.UNAUTHORIZED,
      ErrorCodes.AUTH.TOKEN_EXPIRED,
    );
  }
}
