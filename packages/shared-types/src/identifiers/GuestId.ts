/**
 * Uniquely identifies a temporary guest participant.
 *
 * Guest identifiers exist only for the lifetime of the
 * collaboration session.
 */
export type GuestId = string & {
  readonly __brand: "GuestId";
};

export function createGuestId(value: string): GuestId {
  return value as GuestId;
}
