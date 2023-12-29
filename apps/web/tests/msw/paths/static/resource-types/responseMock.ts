import type { SdkModels } from '@devopness/sdk-js'

import { resourceTypesOptions } from './utils'
import {
  resourceTypeHumanReadableFromSdk,
  resourceTypeHumanReadableFromSdkPlural,
} from 'src/constants/resourceTypes'

// TODO: populate this mock with data
const resourceTypesOptionsStaticMock: SdkModels.ResourceTypeRelation[] =
  resourceTypesOptions.map((resourceType) => ({
    resource_type: resourceType,
    resource_type_human_readable:
      resourceTypeHumanReadableFromSdk[resourceType],
    resource_type_human_readable_plural:
      resourceTypeHumanReadableFromSdkPlural[resourceType],
    can_be_child_of: [],
    can_be_parent_of: [],
    supported_operations: [],
  }))

export { resourceTypesOptionsStaticMock }
