import { InvalidJsonError } from "@repo/shared-errors";

/**
 * Parses a JSON string into a JavaScript value.
 *
 * Throws:
 * - InvalidJsonError if the payload is not valid JSON.
 */
export function parseJson(rawJson: string): unknown {
  try {
    return JSON.parse(rawJson);
  } catch {
    throw new InvalidJsonError();
  }
}
