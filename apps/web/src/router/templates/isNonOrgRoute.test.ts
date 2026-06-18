import isNonOrgRoute from './isNonOrgRoute'

describe('isNonOrgRoute', () => {
  it('matches routes without organization context', () => {
    expect(isNonOrgRoute('/profile/billing')).toBe(true)
    expect(isNonOrgRoute('/profile/teams/invitations')).toBe(true)
    expect(isNonOrgRoute('/profile/personal-access-tokens')).toBe(true)
    expect(isNonOrgRoute('/oauth/authorize')).toBe(true)
    expect(isNonOrgRoute('/oauth/authorize/')).toBe(true)
    expect(isNonOrgRoute('/team-invitations/9/accept')).toBe(true)
    expect(isNonOrgRoute('/team-invitations/9/reject/')).toBe(true)
  })

  it('does not match routes that keep or resolve organization context', () => {
    expect(isNonOrgRoute('/@acme/projects')).toBe(false)
    expect(isNonOrgRoute('/projects/3')).toBe(false)
    expect(isNonOrgRoute('/organizations')).toBe(false)
    expect(isNonOrgRoute('/organizations/add')).toBe(false)
    expect(isNonOrgRoute('/actions/42068')).toBe(false)
    expect(isNonOrgRoute('/actions/42068/retry')).toBe(false)
    expect(isNonOrgRoute('/@acme/projects/add')).toBe(false)
  })
})
