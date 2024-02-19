import type { SdkModels } from '@devopness/sdk-js'
import { faker } from '@faker-js/faker'
import {
  DEFAULT_CREATED_AT,
  DEFAULT_UPDATED_AT,
} from 'tests-utils/msw/constants'
import { userMock } from 'tests-utils/msw/users/responseMock'

const teamMemberResponseMock: SdkModels.Member = {
  team: {
    id: 1,
    name: faker.internet.displayName(),
    photo_url: faker.internet.avatar(),
    created_at: faker.date.past().toDateString(),
    updated_at: new Date().toDateString(),
  },
  user: userMock,
  created_at: DEFAULT_CREATED_AT,
  updated_at: DEFAULT_UPDATED_AT,
}

export { teamMemberResponseMock }
