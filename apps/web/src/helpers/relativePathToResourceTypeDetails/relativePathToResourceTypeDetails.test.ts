import { relativePathToResourceTypeDetails } from '.'
import type {
  DevopnessResourceType,
  ResourceType,
} from 'src/constants/resourceTypes'

const pathVariations = [
  {
    pathname: '/projects/123/applications/456',
    resourceType: 'applications',
    expected: '',
  },
  {
    pathname: '/projects/123/applications/456/pipelines',
    resourceType: 'applications',
    expected: '..',
  },
  {
    pathname: '/projects/123/applications/456/pipelines/789',
    resourceType: 'applications',
    expected: '../..',
  },
  {
    pathname: '/projects/123/applications/456/pipelines/789',
    resourceType: 'pipelines',
    expected: '',
  },
  {
    pathname: '/projects/123/applications/456/pipelines/789/steps',
    resourceType: 'applications',
    expected: '../../..',
  },
  {
    pathname: '/projects/123/applications/456/pipelines/789/steps',
    resourceType: 'pipelines',
    expected: '..',
  },
  {
    pathname: '/projects/123/environments/456/servers/789/connect',
    resourceType: 'servers',
    expected: '..',
  },
  {
    pathname: '/projects/123/virtual-hosts/456/linked-resources/link/servers',
    resourceType: 'virtual-hosts',
    expected: '../../..',
  },
  {
    pathname: '/projects/123/environments/456',
    resourceType: undefined,
    expected: '',
  },
] as const

describe('relativePathToResourceTypeDetails helper', () => {
  it.each(pathVariations)(
    'Should return correct relative path for $pathname with resource type $resourceType',
    ({ pathname, resourceType, expected }) => {
      const result = relativePathToResourceTypeDetails({
        pathname,
        resourceType: resourceType as DevopnessResourceType | ResourceType,
      })
      expect(result).toBe(expected)
    }
  )
})
