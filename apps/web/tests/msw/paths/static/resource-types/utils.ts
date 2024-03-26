import path from 'path'

import { resourceTypePluralOptions } from 'src/constants/resourceTypes'

const BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS = path.join(
  'static',
  'resource-types'
)

export {
  BASE_ENDPOINT_GET_RESOURCE_TYPES_OPTIONS,
  resourceTypePluralOptions as resourceTypesOptions,
}
