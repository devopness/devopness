import { SdkModels } from '@devopness/sdk-js'

type FinishedActionStatus =
  | typeof SdkModels.ActionStatus.Completed
  | typeof SdkModels.ActionStatus.Failed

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
): status is FinishedActionStatus {
  return (
    status === SdkModels.ActionStatus.Completed ||
    status === SdkModels.ActionStatus.Failed
  )
}
