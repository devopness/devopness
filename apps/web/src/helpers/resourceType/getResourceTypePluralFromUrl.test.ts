import { getResourceTypePluralFromUrl } from '.'

const routeVariations = [
  {
    route: '/sign-in',
    expectedResourceTypePlural: undefined,
  },
  {
    route: '/sign-up',
    expectedResourceTypePlural: undefined,
  },
  {
    route: '/actions',
    expectedResourceTypePlural: undefined,
  },
  {
    route: '/actions/456',
    expectedResourceTypePlural: undefined,
  },
  {
    route: '/profile/billing',
    expectedResourceTypePlural: 'billing',
  },
  {
    route: '/profile/teams/invitations',
    expectedResourceTypePlural: 'user-team-invitations',
  },
  {
    route: '/projects',
    expectedResourceTypePlural: 'projects',
  },
  {
    route: '/@myorg/projects/add',
    expectedResourceTypePlural: 'projects',
  },
  {
    route: '/projects/123',
    expectedResourceTypePlural: 'projects',
  },
  {
    route: '/projects/100/edit',
    expectedResourceTypePlural: 'projects',
  },
  {
    route: '/projects/123/roles',
    expectedResourceTypePlural: 'roles',
  },
  {
    route: '/projects/123/roles/add',
    expectedResourceTypePlural: 'roles',
  },
  {
    route: '/projects/123/roles/123',
    expectedResourceTypePlural: 'roles',
  },
  {
    route: '/projects/123/roles/123/edit',
    expectedResourceTypePlural: 'roles',
  },
  {
    route: '/projects/123/roles/123/remove',
    expectedResourceTypePlural: 'roles',
  },
  {
    route: '/projects/101/teams/add',
    expectedResourceTypePlural: 'teams',
  },
  {
    route: '/projects/123/teams',
    expectedResourceTypePlural: 'teams',
  },
  {
    route: '/projects/101/teams/add',
    expectedResourceTypePlural: 'teams',
  },
  {
    route: '/projects/101/teams/2/members',
    expectedResourceTypePlural: 'members',
  },
  {
    route: '/projects/101/teams/2/members/invitations',
    expectedResourceTypePlural: 'invitations',
  },
  {
    route: '/projects/123/environments/add',
    expectedResourceTypePlural: 'environments',
  },
  {
    route: '/projects/1793/environments/archived',
    expectedResourceTypePlural: 'environments',
  },
  {
    route: '/projects/1793/environments/3396/archive',
    expectedResourceTypePlural: 'environments',
  },
  {
    route: '/projects/1793/environments/3769/unarchive',
    expectedResourceTypePlural: 'environments',
  },
  {
    route: '/projects/239/environments/419/ssh-keys/',
    expectedResourceTypePlural: 'ssh-keys',
  },
  {
    route: '/projects/239/environments/419/ssh-keys/actions/',
    expectedResourceTypePlural: 'ssh-keys',
  },
  {
    route: '/projects/239/environments/419/ssh-keys/123/actions/targets',
    expectedResourceTypePlural: 'ssh-keys',
  },
  {
    route: '/projects/123/environments/123/applications/actions',
    expectedResourceTypePlural: 'applications',
  },
  {
    route:
      '/projects/1793/environments/3396/applications/2239/linked-resources',
    expectedResourceTypePlural: 'applications',
  },
  {
    route:
      '/projects/1793/environments/3396/applications/2239/linked-resources/link',
    expectedResourceTypePlural: 'applications',
  },
  {
    route:
      '/projects/123/environments/456/applications/789/linked-resources/servers/123/unlink',
    expectedResourceTypePlural: 'applications',
  },
  {
    route: '/projects/2/environments/2/applications/55/deployments',
    expectedResourceTypePlural: 'applications',
  },
  {
    route: '/projects/2/environments/2/applications/55/files',
    expectedResourceTypePlural: 'applications',
  },
  {
    route: '/projects/2/environments/2/applications/55/files/60',
    expectedResourceTypePlural: 'applications',
  },
  {
    route: '/projects/2/environments/2/applications/55/files/60/edit',
    expectedResourceTypePlural: 'applications',
  },
  {
    route: '/projects/2/environments/2/applications/55/pipelines/60',
    expectedResourceTypePlural: 'applications',
  },
  {
    route: '/projects/2/environments/2/applications/55/pipelines/60/steps',
    expectedResourceTypePlural: 'applications',
  },
  {
    route: '/projects/2/environments/2/applications/55/pipelines/60/steps/add',
    expectedResourceTypePlural: 'applications',
  },
  {
    route: '/projects/123/environments/123/applications/123/deploy',
    expectedResourceTypePlural: 'applications',
  },
  {
    route: '/projects/2/environments/2/applications/55/ssl-certificates/60',
    expectedResourceTypePlural: 'ssl-certificates',
  },
  {
    route: '/projects/1/environments/2/daemons/3/edit',
    expectedResourceTypePlural: 'daemons',
  },
  {
    route: '/projects/1/environments/2/daemons/3/edit',
    expectedResourceTypePlural: 'daemons',
  },
  {
    route: '/projects/1793/environments/3396/team-memberships/2000/remove',
    expectedResourceTypePlural: 'team-memberships',
  },
  {
    route: '/projects/239/environments/490/servers/add',
    expectedResourceTypePlural: 'servers',
  },
  {
    route: '/projects/123/environments/123/servers/123/connect',
    expectedResourceTypePlural: 'servers',
  },
  {
    route: '/projects/123/environments/123/servers/123/start',
    expectedResourceTypePlural: 'servers',
  },
  {
    route: '/projects/123/environments/123/servers/123/stop',
    expectedResourceTypePlural: 'servers',
  },
  {
    route: '/projects/123/environments/123/servers/123/configure',
    expectedResourceTypePlural: 'servers',
  },
  {
    route: '/projects/123/environments/123/servers/123/rotate-key',
    expectedResourceTypePlural: 'servers',
  },
  {
    route: '/projects/123/environments/123/daemons/123/reload',
    expectedResourceTypePlural: 'daemons',
  },
  {
    route: '/projects/123/environments/123/services/123/stop',
    expectedResourceTypePlural: 'services',
  },
  {
    route: '/projects/123/environments/123/networks/123',
    expectedResourceTypePlural: 'networks',
  },
  {
    route: '/projects/123/environments/123/networks/123/subnets/123',
    expectedResourceTypePlural: 'subnets',
  },
  {
    route: '/projects/123/environments/123/virtual-hosts/123/deploy',
    expectedResourceTypePlural: 'virtual-hosts',
  },
  {
    route: '/projects/123/environments/123/virtual-hosts/123/actions',
    expectedResourceTypePlural: 'virtual-hosts',
  },
  {
    route:
      '/projects/123/environments/123/virtual-hosts/123/linked-resources/link/servers',
    expectedResourceTypePlural: 'virtual-hosts',
  },
  {
    route:
      '/projects/123/teams/123/invitations/ec1005d1-5101-4246-81d5-9f381f7fd33a/remove',
    expectedResourceTypePlural: 'invitations',
  },
  // Organization slug-based routes
  {
    route: '/@myorg',
    expectedResourceTypePlural: 'organizations',
  },
  {
    route: '/@devopness-test',
    expectedResourceTypePlural: 'organizations',
  },
  {
    route: '/@myorg/edit',
    expectedResourceTypePlural: 'organizations',
  },
  {
    route: '/@myorg/remove',
    expectedResourceTypePlural: 'organizations',
  },
  {
    route: '/@myorg/teams',
    expectedResourceTypePlural: 'teams',
  },
  {
    route: '/@myorg/teams/add',
    expectedResourceTypePlural: 'teams',
  },
  {
    route: '/@myorg/teams/123',
    expectedResourceTypePlural: 'teams',
  },
  {
    route: '/@myorg/teams/123/edit',
    expectedResourceTypePlural: 'teams',
  },
  {
    route: '/@myorg/teams/123/remove',
    expectedResourceTypePlural: 'teams',
  },
  {
    route: '/@myorg/teams/123/members',
    expectedResourceTypePlural: 'members',
  },
  {
    route: '/@myorg/teams/123/members/456',
    expectedResourceTypePlural: 'members',
  },
  {
    route: '/@myorg/teams/123/members/456/remove',
    expectedResourceTypePlural: 'members',
  },
  {
    route: '/@myorg/teams/123/invitations',
    expectedResourceTypePlural: 'invitations',
  },
  {
    route: '/@myorg/teams/123/invitations/add',
    expectedResourceTypePlural: 'invitations',
  },
  {
    route:
      '/@myorg/teams/123/invitations/ec1005d1-5101-4246-81d5-9f381f7fd33a/remove',
    expectedResourceTypePlural: 'invitations',
  },
  {
    route: '/@myorg/roles',
    expectedResourceTypePlural: 'roles',
  },
  {
    route: '/@myorg/roles/add',
    expectedResourceTypePlural: 'roles',
  },
  {
    route: '/@myorg/roles/123',
    expectedResourceTypePlural: 'roles',
  },
  {
    route: '/@myorg/roles/123/edit',
    expectedResourceTypePlural: 'roles',
  },
  {
    route: '/@myorg/roles/123/remove',
    expectedResourceTypePlural: 'roles',
  },
  {
    route: '/@myorg/projects',
    expectedResourceTypePlural: 'projects',
  },
  {
    route: '/@myorg/projects/add',
    expectedResourceTypePlural: 'projects',
  },
] satisfies Array<{
  route: string
  expectedResourceTypePlural: ReturnType<typeof getResourceTypePluralFromUrl>
}>

describe('getResourceTypeFromUrl helper', () => {
  it('Should return undefined if no route provided', () => {
    const resourceTypePlural = getResourceTypePluralFromUrl('')

    expect(resourceTypePlural).toEqual(undefined)
  })

  it.each(routeVariations)(
    'Should return default url if route is $route with trailing slash',
    ({ route, expectedResourceTypePlural }) => {
      const resourceTypePlural = getResourceTypePluralFromUrl(`${route}/`)
      expect(resourceTypePlural).toEqual(expectedResourceTypePlural)
    }
  )
})
