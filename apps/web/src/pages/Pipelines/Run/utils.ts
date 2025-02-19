import type { UnpackNestedValue } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import type { SourceStepFormData } from './SourceStep'

import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'

type PipelineOptionData = Pick<
  SdkModels.PipelineRelation,
  keyof Exclude<
    UnpackNestedValue<NonNullable<SourceStepFormData['pipeline']>['value']>,
    'add-pipeline'
  >
>

type FindLastDeployedRefProps = {
  repository: SdkModels.Repository
  lastDeployment: SdkModels.ActionDeploymentContent
  defaultBranch?: string
}

/**
 * Finds the last deployed reference (branch or tag) in a repository based on deployment information
 *
 * @param props - The parameters object
 * @param props.repository - The repository to search in
 * @param props.lastDeployment - The last deployment information
 * @param props.defaultBranch - The default branch to fallback to if the requested branch is not found (defaults to 'main')
 *
 * @returns The found reference, or undefined if not found
 */
const findLastDeployedRef = ({
  repository,
  lastDeployment,
  defaultBranch = 'main',
}: FindLastDeployedRefProps) => {
  if (lastDeployment.source_type === 'branch') {
    // First try to find the last deployed branch
    const lastDeployedBranch = repository.branches.find(
      (branch) => branch.name === lastDeployment.source_ref
    )
    if (lastDeployedBranch) return lastDeployedBranch

    // Fallback to default branch if last deployed branch not found
    return repository.branches.find((branch) => branch.name === defaultBranch)
  }

  if (lastDeployment.source_type === 'tag') {
    return repository.tags.find((tag) => tag.name === lastDeployment.source_ref)
  }

  return undefined
}

function formatPipelineToFormOption({
  id,
  name,
  operation,
  operation_human_readable,
}: PipelineOptionData) {
  return {
    label: `${operation_human_readable}:${name}`,
    value: {
      name,
      id,
      operation,
      operation_human_readable,
    },
  }
}

/**
 * Gets a descriptive subtitle for a pipeline operation
 *
 * @param operation - The operation name (e.g., 'get-status', 'stop', 'restart')
 * @returns A user-friendly subtitle describing the operation, or null if operation is not recognized
 */
function getOperationSubtitle(operation: string): string | null {
  switch (operation) {
    case 'get-status':
      return 'View the current status of your resource. This operation will check if the resource is running properly and display relevant status information.'
    case 'stop':
      return 'Safely stop the execution of your resource. This operation will gracefully terminate all running processes and ensure proper shutdown procedures are followed.'
    case 'restart':
      return 'Restart your resource to apply changes and refresh its state. This operation will perform a clean shutdown followed by a fresh startup, ensuring all recent configurations are properly applied.'
    case 'start':
      return 'Start your resource and make it available for use. This operation will initialize all necessary processes and ensure the resource is properly configured.'
    case 'rotate-key':
      return 'Generate and update access credentials for your resource. This operation helps maintain security by replacing existing keys with new ones.'
    case 'reload':
      return 'Reload your resource configuration without interrupting its execution. This operation allows you to apply changes while maintaining service availability.'
    default:
      return null
  }
}

type OperationWarning = {
  type: 'error' | 'warning' | 'success'
  description: string
} | null

/**
 * Gets a warning message for specific operation and resource type combinations
 *
 * @param operation - The operation name (e.g., 'get-status', 'stop', 'restart')
 * @param resourceTypePlural - The plural type of resource being operated on
 * @returns An object containing the warning type and description, or null if no warning applies
 */
function getOperationWarning(
  operation: string,
  resourceTypePlural: string | undefined
): OperationWarning {
  if (operation === 'stop' && resourceTypePlural === 'servers') {
    return {
      type: 'warning',
      description: `When a ${label.server} is stopped, the following will happen:

• All ${label.applications} and ${label.services} running on this ${label.server} will become unavailable
• The public IP address may change, if the server doesn't have a static IP addres attached to it on ${label.cloudProvider}

Are you sure you want to stop this ${label.server}?`,
    }
  }

  return null
}

export type { PipelineOptionData, OperationWarning }
export {
  findLastDeployedRef,
  formatPipelineToFormOption,
  getOperationSubtitle,
  getOperationWarning,
}
