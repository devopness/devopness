import { getResourceTypeFromUrl } from '.'

const routeVariations = [
  {
    route: '/404',
    expectedResourceType: undefined,
  },
  {
    route: '/sign-in',
    expectedResourceType: undefined,
  },
  {
    route: '/sign-up',
    expectedResourceType: undefined,
  },
  {
    route: '/actions',
    expectedResourceType: undefined,
  },
  {
    route: '/actions/456',
    expectedResourceType: undefined,
  },
  {
    route: '/profile/billing',
    expectedResourceType: undefined,
  },
  {
    route: '/profile/cloud-providers',
    expectedResourceType: 'cloud-provider',
  },
  {
    route: '/profile/cloud-providers/123',
    expectedResourceType: 'cloud-provider',
  },
  {
    route: '/profile/cloud-providers/123/edit',
    expectedResourceType: 'cloud-provider',
  },
  {
    route: '/profile/cloud-providers/123/remove',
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
    route: '/profile/source-providers/123/edit',
    expectedResourceType: 'source-provider',
  },
  {
    route: '/profile/source-providers/123/remove',
    expectedResourceType: 'source-provider',
  },
  {
    route: '/profile/teams/invitations',
    expectedResourceType: 'invitation',
  },
  {
    route: '/projects',
    expectedResourceType: 'project',
  },
  {
    route: '/projects/add',
    expectedResourceType: 'project',
  },
  {
    route: '/projects/123',
    expectedResourceType: 'project',
  },
  {
    route: '/projects/100/edit',
    expectedResourceType: 'project',
  },
  {
    route: '/projects/123/roles',
    expectedResourceType: 'role',
  },
  {
    route: '/projects/123/roles/add',
    expectedResourceType: 'role',
  },
  {
    route: '/projects/123/roles/123',
    expectedResourceType: 'role',
  },
  {
    route: '/projects/123/roles/123/edit',
    expectedResourceType: 'role',
  },
  {
    route: '/projects/123/roles/123/remove',
    expectedResourceType: 'role',
  },
  {
    route: '/projects/101/teams/add',
    expectedResourceType: 'team',
  },
  {
    route: '/projects/123/teams',
    expectedResourceType: 'team',
  },
  {
    route: '/projects/101/teams/add',
    expectedResourceType: 'team',
  },
  {
    route: '/projects/101/teams/2/members',
    expectedResourceType: 'member',
  },
  {
    route: '/projects/101/teams/2/members/invitations',
    expectedResourceType: 'invitation',
  },
  {
    route: '/projects/123/environments/add',
    expectedResourceType: 'environment',
  },
  {
    route: '/projects/1793/environments/archived',
    expectedResourceType: 'environment',
  },
  {
    route: '/projects/1793/environments/3396/archive',
    expectedResourceType: 'environment',
  },
  {
    route: '/projects/1793/environments/3769/unarchive',
    expectedResourceType: 'environment',
  },
  {
    route: '/projects/239/environments/419/ssh-keys/',
    expectedResourceType: 'ssh-key',
  },
  {
    route: '/projects/239/environments/419/ssh-keys/actions/',
    expectedResourceType: 'ssh-key',
  },
  {
    route: '/projects/239/environments/419/ssh-keys/123/actions/targets',
    expectedResourceType: 'ssh-key',
  },
  {
    route: '/projects/123/environments/123/applications/actions',
    expectedResourceType: 'application',
  },
  {
    route:
      '/projects/1793/environments/3396/applications/2239/linked-resources',
    expectedResourceType: 'application',
  },
  {
    route:
      '/projects/1793/environments/3396/applications/2239/linked-resources/link',
    expectedResourceType: 'application',
  },
  {
    route:
      '/projects/123/environments/456/applications/789/linked-resources/servers/123/unlink',
    expectedResourceType: 'application',
  },
  {
    route: '/projects/2/environments/2/applications/55/deployments',
    expectedResourceType: 'application',
  },
  {
    route: '/projects/2/environments/2/applications/55/files',
    expectedResourceType: 'application',
  },
  {
    route: '/projects/2/environments/2/applications/55/files/60',
    expectedResourceType: 'application',
  },
  {
    route: '/projects/2/environments/2/applications/55/files/60/edit',
    expectedResourceType: 'application',
  },
  {
    route: '/projects/2/environments/2/applications/55/pipelines/60',
    expectedResourceType: 'application',
  },
  {
    route: '/projects/2/environments/2/applications/55/pipelines/60/steps',
    expectedResourceType: 'application',
  },
  {
    route: '/projects/2/environments/2/applications/55/pipelines/60/steps/add',
    expectedResourceType: 'application',
  },
  {
    route: '/projects/2/environments/2/applications/55/ssl-certificates/60',
    expectedResourceType: 'ssl-certificate',
  },
  {
    route: '/projects/1/environments/2/daemons/3/edit',
    expectedResourceType: 'daemon',
  },
  {
    route: '/projects/1/environments/2/daemons/3/edit',
    expectedResourceType: 'daemon',
  },
  {
    route: '/projects/1793/environments/3396/team-memberships/2000/remove',
    expectedResourceType: 'team-membership',
  },
  {
    route: '/projects/239/environments/490/servers/add',
    expectedResourceType: 'server',
  },
  {
    route: '/projects/123/environments/123/servers/123/setup',
    expectedResourceType: 'server',
  },
  {
    route: '/projects/123/environments/123/servers/123/start',
    expectedResourceType: 'server',
  },
  {
    route: '/projects/123/environments/123/servers/123/stop',
    expectedResourceType: 'server',
  },
  {
    route: '/projects/123/environments/123/daemons/123/reload',
    expectedResourceType: 'daemon',
  },
  {
    route: '/projects/123/environments/123/services/123/stop',
    expectedResourceType: 'service',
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
    route: '/projects/123/environments/123/virtual-hosts/123/run-pipeline',
    expectedResourceType: 'virtual-host',
  },
  {
    route: '/projects/123/environments/123/virtual-hosts/123/actions',
    expectedResourceType: 'virtual-host',
  },
  {
    route:
      '/projects/123/environments/123/virtual-hosts/123/linked-resources/link/servers',
    expectedResourceType: 'virtual-host',
  },
] satisfies Array<{
  route: string
  expectedResourceType: ReturnType<typeof getResourceTypeFromUrl>
}>

describe('getResourceTypeFromUrl helper', () => {
  it('Should return undefined if no route provided', () => {
    const resourceType = getResourceTypeFromUrl('')

    expect(resourceType).toEqual(undefined)
  })

  it.each(routeVariations)(
    'Should return default url if route is $route with trailing slash',
    ({ route, expectedResourceType }) => {
      const resourceType = getResourceTypeFromUrl(`${route}/`)
      expect(resourceType).toEqual(expectedResourceType)
    }
  )
})
