import { BadRequestError } from "../common/BadRequestError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";
export class InvalidMessageError extends BadRequestError {
  constructor() {
    super("Invalid WebSocket message.", ErrorCodes.VALIDATION.INVALID_INPUT);
  }
}
