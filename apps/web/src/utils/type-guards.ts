function isDefined<T>(data: T | null | undefined): data is T {
  return typeof data !== 'undefined' && data !== null
}

function isObjectKeyValidator<T extends Record<string, any>>(object: T) {
  return <K extends string>(key: K | Omit<string, K>): key is K =>
    (key as string) in object
}

/**
 * Use failWhenUndefined() to assert state which your program assumes to be true
 */
function failWhenUndefined(value: boolean, message?: string): asserts value
function failWhenUndefined<T>(
  value: T | null | undefined,
  message?: string
): asserts value is T
function failWhenUndefined(value: any, message?: string) {
  if (value === false || value === null || typeof value === 'undefined') {
    throw new Error(message)
  }
}

export { isDefined, isObjectKeyValidator, failWhenUndefined }
