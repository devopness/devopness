import { SdkModels } from '@devopness/sdk-js'
import { faker } from '@faker-js/faker'

export const userMock: SdkModels.UserRelation = {
  id: faker.number.int({
    min: 1,
    max: 10,
  }),
  name: faker.internet.username(),
  email: faker.internet.email(),
  language: faker.helpers.enumValue(SdkModels.Language),
  active: faker.datatype.boolean(),
  created_at: faker.date.past().toISOString(),
  updated_at: faker.date.past().toISOString(),
  url_slug: faker.lorem.slug(),
}
