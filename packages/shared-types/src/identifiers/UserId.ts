/**
 * Uniquely identifies a registered user.
 *
 * A UserId represents a persistent identity within the
 * application and is typically obtained after successful
 * authentication.
 */
// UserId.ts
import { toBrand } from "../toBrand.js";

export type UserId = string & {
  readonly __brand: "UserId";
};

export function createUserId(): UserId {
  return toBrand<UserId>(crypto.randomUUID());
}

export function toUserId(value: string): UserId {
  return toBrand<UserId>(value);
}
