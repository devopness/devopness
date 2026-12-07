import { getLastResourceTypeFromUrl } from '.'

const routeVariations = [
  {
    route: '/profile/teams/invitations',
    expectedResourceType: 'user-team-invitations',
  },
  {
    route: '/projects',
    expectedResourceType: 'projects',
  },
  {
    route: '/projects/123',
    expectedResourceType: 'projects',
  },
  {
    route: '/projects/123/roles/123',
    expectedResourceType: 'roles',
  },
  {
    route: '/projects/123/teams/123',
    expectedResourceType: 'teams',
  },
  {
    route: '/projects/123/teams/123/members/123',
    expectedResourceType: 'members',
  },
  {
    route: '/projects/123/environments/123',
    expectedResourceType: 'environments',
  },
  {
    route: '/projects/123/environments/123/applications/123/files/123',
    expectedResourceType: 'files',
  },
  {
    route: '/projects/123/environments/123/applications/123/files/123/remove',
    expectedResourceType: 'files',
  },
  {
    route:
      '/projects/123/environments/123/applications/123/variables/123/remove',
    expectedResourceType: 'variables',
  },
  {
    route: '/projects/123/environments/123/applications/123/pipelines/123',
    expectedResourceType: 'pipelines',
  },
  {
    route:
      '/projects/123/environments/123/applications/123/ssl-certificates/123',
    expectedResourceType: 'ssl-certificates',
  },
  {
    route: '/projects/123/environments/123/daemons/123',
    expectedResourceType: 'daemons',
  },
  {
    route: '/projects/123/environments/123/servers/123',
    expectedResourceType: 'servers',
  },
  {
    route: '/projects/123/environments/123/networks/123',
    expectedResourceType: 'networks',
  },
  {
    route: '/projects/123/environments/123/networks/123/subnets/123',
    expectedResourceType: 'subnets',
  },
  {
    route:
      '/projects/123/environments/123/networks/123/subnets/123/linked-resources/servers/123/unlink',
    expectedResourceType: 'servers',
  },
  {
    route:
      '/projects/123/environments/123/networks/123/subnets/123/linked-resources/link/servers',
    expectedResourceType: 'servers',
  },
  {
    route: '/projects/123/environments/123/servers/add',
    expectedResourceType: 'servers',
  },
  {
    route: '/projects/123/environments/123/servers/123/edit',
    expectedResourceType: 'servers',
  },
  {
    route: '/projects/123/environments/123/servers/123/remove',
    expectedResourceType: 'servers',
  },
  // Organization slug-based routes
  {
    route: '/@myorg',
    expectedResourceType: 'organizations',
  },
  {
    route: '/@myorg/edit',
    expectedResourceType: 'organizations',
  },
  {
    route: '/@myorg/remove',
    expectedResourceType: 'organizations',
  },
  {
    route: '/@myorg/teams/123',
    expectedResourceType: 'teams',
  },
  {
    route: '/@myorg/teams/123/edit',
    expectedResourceType: 'teams',
  },
  {
    route: '/@myorg/teams/123/remove',
    expectedResourceType: 'teams',
  },
  {
    route: '/@myorg/teams/123/members/456',
    expectedResourceType: 'members',
  },
  {
    route: '/@myorg/roles/123',
    expectedResourceType: 'roles',
  },
  {
    route: '/@myorg/roles/123/edit',
    expectedResourceType: 'roles',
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
