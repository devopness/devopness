import isNonOrgRoute, { shouldShowOrgSidebar } from './isNonOrgRoute'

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

describe('shouldShowOrgSidebar', () => {
  const noContext = {
    hasOrganizationContext: false,
    isResolvingOrgContext: false,
  }

  it('hides sidebar on explicit non-org routes', () => {
    expect(
      shouldShowOrgSidebar({
        pathname: '/oauth/authorize',
        hasOrganizationContext: true,
        isResolvingOrgContext: false,
      })
    ).toBe(false)
  })

  it('shows sidebar on /organizations without selected org', () => {
    expect(
      shouldShowOrgSidebar({
        pathname: '/organizations',
        ...noContext,
      })
    ).toBe(true)
  })

  it('shows sidebar when organization context is resolved', () => {
    expect(
      shouldShowOrgSidebar({
        pathname: '/@acme/projects',
        hasOrganizationContext: true,
        isResolvingOrgContext: false,
      })
    ).toBe(true)
  })

  it('shows sidebar while resolving org on inferrable routes', () => {
    expect(
      shouldShowOrgSidebar({
        pathname: '/actions/42068',
        ...noContext,
        isResolvingOrgContext: true,
      })
    ).toBe(true)
  })

  it('hides sidebar on unknown or removed paths without org context', () => {
    expect(
      shouldShowOrgSidebar({
        pathname: '/projects/add',
        ...noContext,
      })
    ).toBe(false)

    expect(
      shouldShowOrgSidebar({
        pathname: '/teams/add',
        ...noContext,
      })
    ).toBe(false)

    expect(
      shouldShowOrgSidebar({
        pathname: '/does-not-exist',
        ...noContext,
      })
    ).toBe(false)
  })

  it('shows sidebar when the API is available', () => {
    expect(
      shouldShowOrgSidebar({
        pathname: '/organizations',
        ...noContext,
        isApiUnavailable: false,
      })
    ).toBe(true)

    expect(
      shouldShowOrgSidebar({
        pathname: '/@acme/projects',
        hasOrganizationContext: true,
        isResolvingOrgContext: false,
        isApiUnavailable: false,
      })
    ).toBe(true)
  })

  it('hides sidebar during an API outage, including /organizations', () => {
    expect(
      shouldShowOrgSidebar({
        pathname: '/organizations',
        ...noContext,
        isApiUnavailable: true,
      })
    ).toBe(false)

    expect(
      shouldShowOrgSidebar({
        pathname: '/@acme/projects',
        hasOrganizationContext: true,
        isResolvingOrgContext: true,
        isApiUnavailable: true,
      })
    ).toBe(false)
  })
})
