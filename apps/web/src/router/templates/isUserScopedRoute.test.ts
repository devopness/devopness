import isUserScopedRoute from './isUserScopedRoute'

describe('isUserScopedRoute', () => {
  it('matches profile routes', () => {
    expect(isUserScopedRoute('/profile/billing')).toBe(true)
    expect(isUserScopedRoute('/profile/teams/invitations')).toBe(true)
    expect(isUserScopedRoute('/profile/personal-access-tokens')).toBe(true)
  })

  it('does not match organization or project routes', () => {
    expect(isUserScopedRoute('/@acme/projects')).toBe(false)
    expect(isUserScopedRoute('/projects/3')).toBe(false)
    expect(isUserScopedRoute('/organizations')).toBe(false)
    expect(isUserScopedRoute('/actions/42068')).toBe(false)
  })
})
