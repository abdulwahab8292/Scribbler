/**
 * Uniquely identifies a collaboration room.
 */
// RoomId.ts
import { toBrand } from "../toBrand.js";
export type RoomId = string & {
  readonly __brand: "RoomId";
};

export function createRoomId(): RoomId {
  return toBrand<RoomId>(crypto.randomUUID());
}

export function toRoomId(value: string): RoomId {
  return toBrand<RoomId>(value);
}
