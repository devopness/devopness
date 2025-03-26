import type { Singularize } from 'src/utils/type-guards'

/**
 * Converts megabytes to gigabytes, returning the result as a string.
 * @param megabytes - The number of megabytes to convert (number or string)
 * @returns The number of gigabytes as a string, or '0' for invalid inputs
 */
function convertMegabytesToGB(megabytes: number | string | null | undefined) {
  // Handle null/undefined
  if (megabytes == null) return '0'

  // Convert string input to number
  const mbValue =
    typeof megabytes === 'string' ? parseFloat(megabytes) : megabytes

  // Handle invalid numbers and negative values
  if (isNaN(mbValue) || mbValue <= 0) return '0'

  // Convert MB to GB (1 GB = 1024 MB)
  const gbValue = mbValue / 1024

  // If the value is less than 1Gb, return the value with 1 decimal place
  if (gbValue < 1) return gbValue.toFixed(1)

  // Return the result as a string
  return gbValue.toFixed(0)
}

/**
 * Convert text from plural to singular, removing suffix 's'
 *
 * @see {Singularize}
 */
const formatTextToSingular = <S extends string>(text: S | undefined) =>
  text?.slice(0, -1) as Singularize<S>

export { convertMegabytesToGB, formatTextToSingular }
