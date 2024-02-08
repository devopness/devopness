import { SdkModels } from '@devopness/sdk-js'
import { faker } from '@faker-js/faker'

import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { resourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'

const mockArray = Array.from(
  {
    length: faker.number.int({
      min: 0,
      max: 10,
    }),
  },
  (_, i) => i + 1
)

const childLinkedResourceMock: SdkModels.ResourceLinkRelation[] = mockArray.map(
  () => {
    const resourceTypeMock = (faker.helpers.enumValue(SdkModels.ResourceType) +
      's') as ResourceTypePlural
    const resourceIdMock = faker.number.int({
      min: 1,
      max: 100,
    })

    return {
      link_type: 'child',
      resource_type_human_readable:
        resourceTypePluralToHumanReadable[resourceTypeMock],
      resource_type: resourceTypeMock,
      resource_id: resourceIdMock,
      can_be_unlinked: true,
      linked_resource_data: {
        id: resourceIdMock,
        name: faker.string.sample(),
        created_at: faker.date.past().toISOString(),
        updated_at: faker.date.past().toISOString(),
      },
    }
  }
)

export { childLinkedResourceMock }
