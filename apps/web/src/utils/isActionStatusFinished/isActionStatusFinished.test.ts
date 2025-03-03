import { SdkModels } from '@devopness/sdk-js'

import { isActionStatusFinished } from '.'

const EXPECTED_RESULTS = {
  [SdkModels.ActionStatus.Completed]: true,
  [SdkModels.ActionStatus.Failed]: true,
  [SdkModels.ActionStatus.Pending]: false,
  [SdkModels.ActionStatus.Waiting]: false,
  [SdkModels.ActionStatus.Skipped]: false,
  [SdkModels.ActionStatus.Queued]: false,
  [SdkModels.ActionStatus.InProgress]: false,
} satisfies Record<SdkModels.ActionStatus, boolean>

describe('isActionStatusFinished', () => {
  it.each(Object.keys(EXPECTED_RESULTS) as SdkModels.ActionStatus[])(
    'should handle "%s" status',
    (status) => {
      expect(isActionStatusFinished(status)).toBe(EXPECTED_RESULTS[status])
    }
  )
})
