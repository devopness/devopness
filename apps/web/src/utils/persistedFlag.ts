/**
 * Reads a boolean flag stored as JSON. The stored value can be a string from this app
 * or another type from an older format, so callers cannot call string methods on it.
 */
export function isPersistedFlagSet(value: unknown): boolean {
  if (typeof value === 'boolean') {
    return value
  }
  return typeof value === 'string' && value.includes('true')
}
