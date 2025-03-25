import type { SdkModels } from '@devopness/sdk-js'
import type { Color, Icon } from '@devopness/ui-react'

const invitationStatusToIcon = {
  accepted: 'checkCircle',
  expired: 'error',
  pending: 'lens',
} as const satisfies Record<`${SdkModels.TeamInvitationStatus}`, Icon>

const invitationStatusToColor = {
  accepted: 'green.600',
  expired: 'red.500',
  pending: 'amber.500',
} as const satisfies Record<`${SdkModels.TeamInvitationStatus}`, Color>

export { invitationStatusToIcon, invitationStatusToColor }
