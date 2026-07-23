/**
 * Builds a `search` object for `@tanstack/react-router`'s `navigate()` from
 * a plain field map, dropping any key whose value is `undefined` or empty
 * so it never ends up literally in the URL (e.g. `?team=undefined`).
 *
 * @param fields - Map of query param name to its (possibly absent) value.
 * @returns A plain object of only the present, non-empty entries.
 */
function toSearchParams(fields: Record<string, string | undefined>) {
  const searchParams = new URLSearchParams()

  for (const [
    key,
    value,
  ] of Object.entries(fields)) {
    if (value) searchParams.set(key, value)
  }

  return Object.fromEntries(searchParams)
}

export { toSearchParams }
