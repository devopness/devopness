import type { UnpackNestedValue } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import type { PrepareStepFormData } from './PrepareStep'

export type PipelineOptionData = Pick<
  SdkModels.PipelineRelation,
  keyof UnpackNestedValue<PrepareStepFormData['pipeline']>['value']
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
