import { SdkModels } from '@devopness/sdk-js'
import { faker } from '@faker-js/faker'
import { capitalize } from 'lodash'

import { DEFAULT_CREATED_AT, DEFAULT_UPDATED_AT } from '../constants'
import { userMock } from '../users/responseMock'

const resource_type = faker.helpers.enumValue(SdkModels.ResourceType)
const pipelineResponseMock: SdkModels.Pipeline = {
  id: 1,
  name: faker.string.alpha(),
  is_auto_generated: faker.datatype.boolean(),
  environment_id: 1,
  max_parallel_actions: faker.number.int({ min: 0, max: 10 }),
  // TODO: change to get from enum, array, etc.
  // e.g: faker.helpers.enumValue(SdkModels.PipelineTriggerWhen) this is just a code example, feel free to choose the best way to do it
  trigger_when: null,
  // TODO: change to get from enum, array, etc.
  // e.g: faker.helpers.enumValue(SdkModels.PipelineOperation) this is just a code example, feel free to choose the best way to do it
  operation: 'deploy',
  operation_human_readable: 'Deploy',
  resource_id: 1,
  resource_type: resource_type,
  resource_type_human_readable: capitalize(resource_type),
  project_id: 1,
  // TODO: populate steps with dynamic data from SDK or Faker
  steps: [],
  created_by_user: userMock,
  created_at: DEFAULT_CREATED_AT,
  updated_at: DEFAULT_UPDATED_AT,
}

export { pipelineResponseMock }
