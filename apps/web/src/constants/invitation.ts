import type { SdkModels } from '@devopness/sdk-js'
import type { Color, Icon } from '@devopness/ui-react'

const invitationStatusToIcon = {
  accepted: 'success',
  expired: 'error',
  pending: 'lens',
  active: 'success',
} as const satisfies Record<
  `${SdkModels.TeamInvitationStatus}` | 'active',
  Icon
>

const invitationStatusToColor = {
  accepted: 'green.600',
  active: 'green.600',
  expired: 'red.500',
  pending: 'amber.500',
} as const satisfies Record<
  `${SdkModels.TeamInvitationStatus}` | 'active',
  Color
>

export { invitationStatusToIcon, invitationStatusToColor }
