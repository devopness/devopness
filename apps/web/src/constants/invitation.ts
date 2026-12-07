import type { SdkModels } from '@devopness/sdk-js'
import type { Color, Icon } from '@devopness/ui-react'

const invitationStatusToIcon = {
  accepted: 'success',
  active: 'success',
  expired: 'error',
  pending: 'lens',
  rejected: 'error',
} as const satisfies Record<`${SdkModels.TeamInvitationStatus}`, Icon>

const invitationStatusToColor = {
  accepted: 'green.600',
  active: 'green.600',
  expired: 'red.500',
  pending: 'amber.500',
  rejected: 'red.500',
} as const satisfies Record<`${SdkModels.TeamInvitationStatus}`, Color>

export { invitationStatusToIcon, invitationStatusToColor }
