import { relativePathToResourceTypeDetails } from '.'

const pathVariations = [
  {
    pathname: '/projects/123/applications/456',
    resourceTypePlural: 'applications',
    expected: '',
  },
  {
    pathname: '/projects/123/applications/456/pipelines',
    resourceTypePlural: 'applications',
    expected: '..',
  },
  {
    pathname: '/projects/123/applications/456/pipelines/789',
    resourceTypePlural: 'applications',
    expected: '../..',
  },
  {
    pathname: '/projects/123/applications/456/pipelines/789',
    resourceTypePlural: 'pipelines',
    expected: '',
  },
  {
    pathname: '/projects/123/applications/456/pipelines/789/steps',
    resourceTypePlural: 'applications',
    expected: '../../..',
  },
  {
    pathname: '/projects/123/applications/456/pipelines/789/steps',
    resourceTypePlural: 'pipelines',
    expected: '..',
  },
  {
    pathname: '/projects/123/environments/456/servers/789/connect',
    resourceTypePlural: 'servers',
    expected: '..',
  },
  {
    pathname: '/projects/123/virtual-hosts/456/linked-resources/link/servers',
    resourceTypePlural: 'virtual-hosts',
    expected: '../../..',
  },
  {
    pathname: '/projects/123/environments/456',
    resourceTypePlural: undefined,
    expected: '',
  },
] as const

describe('relativePathToResourceTypeDetails helper', () => {
  it.each(pathVariations)(
    'Should return correct relative path for $pathname with resource type $resourceType',
    ({ pathname, resourceTypePlural, expected }) => {
      expect(
        relativePathToResourceTypeDetails({
          pathname,
          resourceTypePlural,
        })
      ).toBe(expected)
    }
  )
})
