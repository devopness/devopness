import { isConfigFileSymlink } from './helpers'

describe('isConfigFileSymlink', () => {
  it('returns true for entries flagged as symbolic links by target', () => {
    expect(
      isConfigFileSymlink({
        target: 'resource-symlink',
      })
    ).toBe(true)
  })

  it('returns true for entries flagged as symbolic links by type', () => {
    expect(
      isConfigFileSymlink({
        type: 'symlink',
      })
    ).toBe(true)
  })

  it('returns true for form data that uses entry_kind', () => {
    expect(
      isConfigFileSymlink({
        entry_kind: 'symlink',
      })
    ).toBe(true)
  })

  it('returns false for non symbolic link entries', () => {
    expect(
      isConfigFileSymlink({
        target: 'resource-config-file',
        type: 'file',
      })
    ).toBe(false)
  })
})
