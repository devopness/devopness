function isDefined<T>(data: T | undefined): data is T {
  return typeof data !== 'undefined'
}

function isObjectKeyValidator<T extends Record<string, any>>(object: T) {
  return <K extends string>(key: K | Omit<string, K>): key is K => {
    const validKeys = Object.keys(object)
    return validKeys.includes(key as string)
  }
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
