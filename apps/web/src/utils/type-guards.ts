export function isDefined<T>(data: T | undefined): data is T {
  return typeof data !== 'undefined'
}

export type StringUnion<T extends string> = T | Omit<string, T>

/**
 * Use failWhenUndefined() to assert state which your program assumes to be true
 */
export function failWhenUndefined(
  value: boolean,
  message?: string
): asserts value
export function failWhenUndefined<T>(
  value: T | null | undefined,
  message?: string
): asserts value is T
export function failWhenUndefined(value: any, message?: string) {
  if (value === false || value === null || typeof value === 'undefined') {
    throw new Error(message)
  }
}
