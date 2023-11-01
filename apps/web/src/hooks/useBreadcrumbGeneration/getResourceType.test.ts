import { getResourceType } from '.'

const routeVariations = [
  {
    route: '/projects',
    expectedResourceType: 'projects',
  },
  {
    route: '/profile/cloud-providers',
    expectedResourceType: 'cloud-providers',
  },
  {
    route: '/profile/source-providers',
    expectedResourceType: 'source-providers',
  },
  {
    route: '/profile/teams/invitations',
    expectedResourceType: 'team-invitations',
  },
  {
    route: '/profile/billing',
    expectedResourceType: 'billings',
  },
]

describe('Page Title Helper', () => {
  it('Should return empty string if no route is provided', () => {
    const resourceType = getResourceType('')

    expect(resourceType).toEqual('')
  })

  it.each(routeVariations)(
    'Should return resourceType if route is $route',
    ({ route, expectedResourceType }) => {
      const title = getResourceType(route)
      expect(title).toEqual(expectedResourceType)
    }
  )

  it.each(routeVariations)(
    'Should return resourceType if route is $route with trailing slash',
    ({ route, expectedResourceType }) => {
      const title = getResourceType(`${route}/`)
      expect(title).toEqual(expectedResourceType)
    }
  )
})
