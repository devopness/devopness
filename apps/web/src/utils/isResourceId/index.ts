import { isNumber } from 'src/utils/isNumber'

/**
 * Checks if a string is a valid resource identifier.
 * A valid resource identifier can be either:
 * - A numeric ID (e.g., "123")
 * - A UUID string (e.g., "123e4567-e89b-12d3-a456-426614174000")
 *
 * @param value - The string to check
 * @returns `true` if the string is a valid resource identifier, `false` otherwise
 *
 * @example
 * ```ts
 * isResourceId("123") // returns true
 * isResourceId("123e4567-e89b-12d3-a456-426614174000") // returns true
 * isResourceId("not-an-id") // returns false
 * isResourceId("") // returns false
 * ```
 */
const isResourceId = (value: string): boolean => {
  if (!value) {
    return false
  }

  const uuidPattern =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i

  return isNumber(value) || uuidPattern.test(value)
}

export { isResourceId }
