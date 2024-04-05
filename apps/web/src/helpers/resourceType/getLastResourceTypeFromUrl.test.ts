import { getLastResourceTypeFromUrl } from '.'

const routeVariations = [
  {
    route: '/profile/cloud-providers',
    expectedResourceType: 'cloud-provider',
  },
  {
    route: '/profile/cloud-providers/123',
    expectedResourceType: 'cloud-provider',
  },
  {
    route: '/profile/source-providers',
    expectedResourceType: 'source-provider',
  },
  {
    route: '/profile/source-providers/123',
    expectedResourceType: 'source-provider',
  },
  {
    route: '/profile/teams/invitations',
    expectedResourceType: 'user-team-invitation',
  },
  {
    route: '/projects',
    expectedResourceType: 'project',
  },
  {
    route: '/projects/123',
    expectedResourceType: 'project',
  },
  {
    route: '/projects/123/roles/123',
    expectedResourceType: 'role',
  },
  {
    route: '/projects/123/teams/123',
    expectedResourceType: 'team',
  },
  {
    route: '/projects/123/teams/123/members/123',
    expectedResourceType: 'member',
  },
  {
    route: '/projects/123/environments/123',
    expectedResourceType: 'environment',
  },
  {
    route: '/projects/123/environments/123/applications/123/files/123',
    expectedResourceType: 'file',
  },
  {
    route: '/projects/123/environments/123/applications/123/pipelines/123',
    expectedResourceType: 'pipeline',
  },
  {
    route:
      '/projects/123/environments/123/applications/123/ssl-certificates/123',
    expectedResourceType: 'ssl-certificate',
  },
  {
    route: '/projects/123/environments/123/daemons/123',
    expectedResourceType: 'daemon',
  },
  {
    route: '/projects/123/environments/123/servers/123',
    expectedResourceType: 'server',
  },
  {
    route: '/projects/123/environments/123/networks/123',
    expectedResourceType: 'network',
  },
  {
    route: '/projects/123/environments/123/networks/123/subnets/123',
    expectedResourceType: 'subnet',
  },
  {
    route:
      '/projects/123/environments/123/networks/123/subnets/123/linked-resources/servers/123/unlink',
    expectedResourceType: 'server',
  },
  {
    route:
      '/projects/123/environments/123/networks/123/subnets/123/linked-resources/link/servers',
    expectedResourceType: 'server',
  },
] satisfies Array<{
  route: string
  expectedResourceType: ReturnType<typeof getLastResourceTypeFromUrl>
}>

describe('getResourceTypeFromUrl helper', () => {
  it('Should return undefined if no route provided', () => {
    const resourceType = getLastResourceTypeFromUrl('')

    expect(resourceType).toEqual(undefined)
  })

  it.each(routeVariations)(
    'Should return default url if route is $route with trailing slash',
    ({ route, expectedResourceType }) => {
      const resourceType = getLastResourceTypeFromUrl(`${route}/`)
      expect(resourceType).toEqual(expectedResourceType)
    }
  )
})
