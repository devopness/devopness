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
  failed: 'tailwind.red.500',
  queued: 'tailwind.blue.600',
  pending: 'tailwind.yellow.600',
  skipped: 'tailwind.gray.400',
  waiting: 'tailwind.yellow.600',
  completed: 'tailwind.green.600',
  'in-progress': 'tailwind.blue.600',
} as const satisfies Record<`${SdkModels.ActionStatus}`, Color>

export { actionStatusToIcon, actionStatusToColor }
