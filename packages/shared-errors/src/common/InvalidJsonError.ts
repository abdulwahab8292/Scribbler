import { BadRequestError } from "./BadRequestError.js";
import { ErrorCodes } from "../base/ErrorCodes.js";

export class InvalidJsonError extends BadRequestError {
  constructor() {
    super("Malformed JSOn", ErrorCodes.COMMON.INVALID_JSON);
  }
}
