/**
 * Uniquely identifies a message exchanged between
 * the client and the server.
 */
import { toBrand } from "../toBrand.js";
export type MessageId = string & {
  readonly __brand: "MessageId";
};

export function createMessageId(): MessageId {
  return toBrand<MessageId>(crypto.randomUUID());
}

export function toMessageId(value: string): MessageId {
  return toBrand<MessageId>(value);
}
