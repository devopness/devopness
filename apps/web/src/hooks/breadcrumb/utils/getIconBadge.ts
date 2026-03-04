import { DropdownOption } from '@devopness/ui-react'
import {
  DevopnessResourceType,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

type IconBadge = DropdownOption['badge']

/**
 * Get icon badge of a resource type.
 */
function getIconBadge(resourceType: DevopnessResourceType): IconBadge {
  return {
    icon: true,
    name: resourceTypeToIcon[resourceType],
    backgroundColor: getColor(resourceTypeToColor[resourceType]),
  }
}

export default getIconBadge
