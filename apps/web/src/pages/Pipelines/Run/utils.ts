import type { UnpackNestedValue } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import type { SourceStepFormData } from './SourceStep'

export type PipelineOptionData = Pick<
  SdkModels.PipelineRelation,
  keyof Exclude<
    UnpackNestedValue<NonNullable<SourceStepFormData['pipeline']>['value']>,
    'add-pipeline'
  >
>

export function formatPipelineToFormOption({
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
