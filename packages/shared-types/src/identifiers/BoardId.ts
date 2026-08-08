import { toBrand } from "../toBrand.js";
/**
 * Uniquely identifies a whiteboard.
 */
export type BoardId = string & {
  readonly __brand: "BoardId";
};

export function createBoardId(): BoardId {
  return toBrand<BoardId>(crypto.randomUUID());
}

export function toBoardId(value: string): BoardId {
  return toBrand<BoardId>(value);
}
