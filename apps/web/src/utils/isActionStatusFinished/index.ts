import { SdkModels } from '@devopness/sdk-js'

/**
 * Validates if action status indicates
 * the action was processed by a worker
 * and either failed or succeeded.
 *
 * @param status - The action status to validate
 * @returns True if the action is completed or failed, false otherwise
 *
 * @example
 * ```ts
 * isStatusFinished('completed') // => true
 * isStatusFinished('failed') // => true
 * isStatusFinished('skipped') // => false
 * ```
 *
 * Note: Skipped is considered false because
 * a skipped action was not processed by a worker.
 */
export function isActionStatusFinished(
  status: SdkModels.ActionStatus | undefined
): status is SdkModels.ActionStatus {
  return (
    !!status &&
    (
      [
        SdkModels.ActionStatus.Completed,
        SdkModels.ActionStatus.Failed,
      ] as SdkModels.ActionStatus[]
    ).includes(status)
  )
}
