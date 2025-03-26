import { getResourceIdFromUrl } from '.'

const routeVariations = [
  {
    route: '/actions',
    resourceTypePlural: 'actions',
    expectedResourceId: undefined,
  },
  {
    route: '/actions/456',
    resourceTypePlural: 'actions',
    expectedResourceId: '456',
  },
  {
    route: '/projects/123',
    resourceTypePlural: 'projects',
    expectedResourceId: '123',
  },
  {
    route: '/projects/123/roles/456',
    resourceTypePlural: 'projects',
    expectedResourceId: '123',
  },
  {
    route: '/projects/123/roles/456',
    resourceTypePlural: 'roles',
    expectedResourceId: '456',
  },
  {
    route: '/projects/101/teams/2/members',
    resourceTypePlural: 'members',
    expectedResourceId: undefined,
  },
  {
    route: '/projects/239/environments/419/ssh-keys/123/actions/targets',
    resourceTypePlural: 'ssh-keys',
    expectedResourceId: '123',
  },
  {
    route: '/projects/239/environments/419/ssh-keys/123/actions/targets',
    resourceTypePlural: 'actions',
    expectedResourceId: undefined,
  },
  {
    route:
      '/projects/239/environments/419/ssh-keys/123/pipelines/123/steps/add',
    resourceTypePlural: 'steps',
    expectedResourceId: undefined,
  },
  {
    route:
      '/projects/123/teams/123/invitations/ec1005d1-5101-4246-81d5-9f381f7fd33a/remove',
    resourceTypePlural: 'invitations',
    expectedResourceId: 'ec1005d1-5101-4246-81d5-9f381f7fd33a',
  },
] satisfies Array<{
  route: string
  resourceTypePlural: Parameters<typeof getResourceIdFromUrl>[0]
  expectedResourceId: ReturnType<typeof getResourceIdFromUrl>
}>

describe('getResourceIdFromUrl helper', () => {
  it('Should return undefined if no route provided', () => {
    const resourceType = getResourceIdFromUrl('')

    expect(resourceType).toEqual(undefined)
  })

  it.each(routeVariations)(
    'Should return $expectedResourceId, when searching for resource type "$resourceTypePlural" using route "$route"',
    ({ route, resourceTypePlural, expectedResourceId }) => {
      const resourceId = getResourceIdFromUrl(resourceTypePlural, route)
      expect(resourceId).toEqual(expectedResourceId)
    }
  )
})
