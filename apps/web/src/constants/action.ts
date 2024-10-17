import type { SdkModels } from '@devopness/sdk-js'

import type { IconType } from 'src/helpers/iconLoader'
import type { Color } from 'src/helpers/theme'

const actionStatusToIcon = {
  failed: 'error',
  queued: 'snooze',
  pending: 'lens',
  skipped: 'skip',
  waiting: 'pending',
  completed: 'checkCircle',
  'in-progress': 'loading',
} as const satisfies Record<`${SdkModels.ActionStatus}`, IconType>

const actionStatusToColor = {
  failed: 'red.500',
  queued: 'blue.600',
  pending: 'amber.500',
  skipped: 'gray.600',
  waiting: 'amber.500',
  completed: 'green.600',
  'in-progress': 'blue.600',
} as const satisfies Record<`${SdkModels.ActionStatus}`, Color>

export { actionStatusToIcon, actionStatusToColor }
