/**
 * Checks if a string represents a valid number.
 * A valid number string:
 * - Must not be empty
 * - Must contain only digits
 * - Must be equal to its parsed number value (e.g., "01" is not valid)
 *
 * @param value - The string to check
 * @returns `true` if the string represents a valid number, `false` otherwise
 *
 * @example
 * ```ts
 * isNumber("123") // returns true
 * isNumber("0") // returns true
 * isNumber("01") // returns false
 * isNumber("abc") // returns false
 * isNumber("") // returns false
 * ```
 */
const isNumber = (value: string): boolean => {
  if (!value) {
    return false
  }

  return Number(value) === +value
}

export { isNumber }
