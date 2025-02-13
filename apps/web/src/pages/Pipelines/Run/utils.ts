import type { UnpackNestedValue } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import type { SourceStepFormData } from './SourceStep'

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

export type { PipelineOptionData }
export { findLastDeployedRef, formatPipelineToFormOption }
