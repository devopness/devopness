import { isPersistedFlagSet } from 'src/utils/persistedFlag'

describe('isPersistedFlagSet', () => {
  it('is true for the string the hook writes', () => {
    expect(isPersistedFlagSet('true')).toBe(true)
  })

  it('is false for the string the hook writes when the flag is off', () => {
    expect(isPersistedFlagSet('false')).toBe(false)
  })

  it('is true for a boolean stored by an older format', () => {
    expect(isPersistedFlagSet(true)).toBe(true)
  })

  it('is false for values that are not a flag', () => {
    expect(isPersistedFlagSet(3)).toBe(false)
    expect(isPersistedFlagSet(null)).toBe(false)
  })
})
