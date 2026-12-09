import { isExactPath, isPathActiveOrDescendant } from './isNavActive'

describe('path helpers', () => {
  it('matches exact paths', () => {
    expect(isExactPath('/projects/3', '/projects/3')).toBe(true)
    expect(isExactPath('/projects/3/', '/projects/3')).toBe(true)
    expect(isExactPath('/projects/3/environments', '/projects/3')).toBe(false)
  })

  it('matches descendants and guards trailing separators', () => {
    expect(isPathActiveOrDescendant('/projects/3/edit', '/projects/3')).toBe(
      true
    )
    expect(isPathActiveOrDescendant('/projects/30', '/projects/3')).toBe(false)
    expect(
      isPathActiveOrDescendant('/projects/3/environments/3', '/projects/3')
    ).toBe(true)
  })
})
