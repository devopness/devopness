import type { Singularize } from 'src/utils/type-guards'

function convertBytesToGB(value: number | string) {
  if (isNaN(Number(value))) {
    return 0
  }

  const bytes = 1024
  const result = Number(value) / bytes

  return result.toFixed(0)
}

/**
 * Convert text from plural to singular, removing suffix 's'
 *
 * @see {Singularize}
 */
const formatTextToSingular = <S extends string>(text: S) =>
  text.slice(0, -1) as Singularize<S>

export { convertBytesToGB, formatTextToSingular }
