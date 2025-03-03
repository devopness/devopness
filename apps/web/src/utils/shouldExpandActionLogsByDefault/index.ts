import { SdkModels } from '@devopness/sdk-js'

import { isActionStatusFinished } from 'src/utils/isActionStatusFinished'

interface ShouldExpandLogsProps {
  /** Whether this is the only target in the action */
  isSingleTarget: boolean
  /** Whether the action has only one step */
  isSingleStep: boolean
  /** Current status of the target */
  targetStatus: SdkModels.ActionStatus | undefined
}

/**
 * Determines whether logs should be expanded by default based on action configuration
 *
 * @param props - Configuration object containing action properties
 * @returns Boolean indicating whether logs should be expanded
 *
 * @example
 * ```ts
 * // Single step action that's completed
 * shouldExpandLogsByDefault({
 *   isSingleTarget: true,
 *   isSingleStep: true,
 *   targetStatus: SdkModels.ActionStatus.Completed
 * }) // => true
 *
 * // Multi-step action that's running
 * shouldExpandLogsByDefault({
 *   isSingleTarget: true,
 *   isSingleStep: false,
 *   targetStatus: SdkModels.ActionStatus.InProgress
 * }) // => true
 * ```
 */
export function shouldExpandLogsByDefault({
  isSingleTarget,
  isSingleStep,
  targetStatus,
}: ShouldExpandLogsProps): boolean {
  if (!isSingleTarget) return false

  const isFinished = isActionStatusFinished(targetStatus)
  const isRunning = targetStatus === SdkModels.ActionStatus.InProgress

  // For single-step actions, only expand when complete
  // For multi-step actions, expand if action is finished or currently running
  return isSingleStep ? isFinished : isFinished || isRunning
}
