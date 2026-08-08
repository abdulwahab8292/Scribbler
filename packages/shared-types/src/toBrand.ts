/**
 * Converts a trusted value into its corresponding branded type.
 *
 * This function performs no runtime validation.
 * It simply tells the TypeScript compiler to treat the value
 * as the specified branded type.
 *
 * The caller is responsible for ensuring that the value has
 * already been validated or originates from a trusted source.
 */
export function toBrand<T>(value: string): T {
  return value as T;
}
