import { SdkModels } from '@devopness/sdk-js'

export type PipelineOptionData = Pick<
  SdkModels.PipelineRelation,
  'id' | 'name' | 'operation' | 'operation_human_readable'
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
    },
  }
}
