import { useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (pipelineId: number) =>
  devopnessApi.pipelines.getPipeline(pipelineId)

export const usePipeline = (
  pipelineId: number,
  options: SWRConfiguration = {}
) => {
  const [isRemoving, setIsRemoving] = useState(false)

  const { data, error } = useSWR<ApiResponse<SdkModels.Pipeline>>(
    pipelineId ? [pipelineId, `pipeline/${pipelineId}`] : undefined,
    fetcher,
    options
  )

  const remove = async (
    pipelineId: number,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError: (error: Error) => void
  ) => {
    setIsRemoving(true)

    try {
      const response = await devopnessApi.pipelines.deletePipeline(pipelineId)

      setIsRemoving(true)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      setIsRemoving(true)

      return callbackError(err as Error)
    }
  }

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    pipeline: data?.data,
    isRemoving,
    remove,
  }
}
