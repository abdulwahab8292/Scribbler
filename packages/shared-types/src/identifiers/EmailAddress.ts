import { toBrand } from "../toBrand.js";
export type EmailAddress = string & {
  readonly __brand: "EmailAddress";
};

export function createEmailAddress(value: string): EmailAddress {
  return toBrand<EmailAddress>(value);
}
