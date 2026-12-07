import { SdkModels } from '@devopness/sdk-js'
import { faker } from '@faker-js/faker'
import { capitalize } from 'lodash'

const mockArray = Array.from(
  {
    length: faker.number.int({
      min: 1,
      max: 10,
    }),
  },
  (_, i) => i + 1
)

const typeMock = faker.helpers.enumValue(SdkModels.EnvironmentType)
export const userEnvironmentMock: SdkModels.EnvironmentRelation[] =
  mockArray.map((id) => ({
    id: id,
    name: faker.string.sample(),
    type: typeMock,
    type_human_readable: capitalize(typeMock),
    description: faker.string.sample(),
    project: null,
    created_at: faker.date.past().toISOString(),
    updated_at: faker.date.past().toISOString(),
    archived_at: null,
  }))
