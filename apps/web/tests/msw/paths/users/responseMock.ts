import { SdkModels } from '@devopness/sdk-js'
import { faker } from '@faker-js/faker'

export const userMock: SdkModels.User | SdkModels.UserRelation = {
  id: faker.number.int({
    min: 1,
    max: 10,
  }),
  name: faker.internet.username(),
  email: faker.internet.email(),
  language: faker.helpers.enumValue(SdkModels.Language),
  active: faker.datatype.boolean(),
  // TODO: create a social accounts mock, should be an array with element or empty array
  social_accounts: [],
  created_at: faker.date.past().toISOString(),
  updated_at: faker.date.past().toISOString(),
}
