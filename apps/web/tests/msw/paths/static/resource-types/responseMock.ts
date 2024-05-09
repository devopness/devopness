import type { SdkModels } from '@devopness/sdk-js'

import { resourceTypesOptions } from './utils'
import {
  formatResourceTypePluralToHumanReadable,
  resourceTypePluralToHumanReadablePlural,
} from 'src/constants/resourceTypes'

// TODO: populate this mock with data
const resourceTypesOptionsStaticMock: SdkModels.ResourceTypeRelation[] =
  resourceTypesOptions.map((resourceType) => ({
    resource_type: resourceType.slice(
      0,
      -1
    ) as SdkModels.ResourceTypeRelation['resource_type'],
    resource_type_human_readable:
      formatResourceTypePluralToHumanReadable(resourceType),
    resource_type_human_readable_plural:
      resourceTypePluralToHumanReadablePlural[resourceType],
    can_be_child_of: [],
    can_be_parent_of: [],
    supported_operations: [],
  }))

export { resourceTypesOptionsStaticMock }
