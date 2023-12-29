import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

const resourceTypesOptions = Object.values(
  SdkModels.ResourceType
) as SdkModels.ResourceType[]

const BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS = path.join(
  'static',
  'resource-types'
)

export { BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS, resourceTypesOptions }
