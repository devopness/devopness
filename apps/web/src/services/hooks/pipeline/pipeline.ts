import { useState } from 'react'

import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (pipelineId: number) =>
  devopnessApi.pipelines.getPipeline(pipelineId)

export const usePipeline = (
  pipelineId?: number,
  options: SWRConfiguration = {}
) => {
  const [
    isRemoving,
    setIsRemoving,
  ] = useState(false)
  const { notifyError } = useNotifications()
  const { data, error } = useSWR<ApiResponse<SdkModels.Pipeline>>(
    pipelineId
      ? [
          pipelineId,
          `pipeline/${pipelineId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    pipelineId: number,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    try {
      setIsRemoving(true)
      const response = await devopnessApi.pipelines.deletePipeline(pipelineId)

      setIsRemoving(false)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>

      notifyError(error.message)
      setIsRemoving(false)

      callbackError && callbackError(error)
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
