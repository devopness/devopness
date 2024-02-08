import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { isDefined } from 'src/utils/type-guards'

const resourceTypesOptions = Object.values(SdkModels.ResourceType)
  .map((resourceType) =>
    resourceType !== 'deployment' ? `${resourceType}s` : undefined
  )
  .filter(isDefined) as ResourceTypePlural[]

const BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS = path.join(
  'static',
  'resource-types'
)

export { BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS, resourceTypesOptions }
