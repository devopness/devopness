import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (_key: string, environmentId: number, page?: number) =>
  devopnessApi.environments.servers.listEnvironmentServers(environmentId, page)

type UseServersProps = {
  environmentId: number | undefined
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useServers({ environmentId, page, options = {} }: UseServersProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(environmentId), [
      `/environments/${environmentId}/servers?page=${page}`,
      environmentId,
      page,
    ]),
    fetcher,
    options
  )
  const { apiMutate, isMutating } = useHandleApiMutate()

  const add = async (
    data: SdkModels.ServerEnvironmentCreate,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.environments.servers.addEnvironmentServer
        >
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(environmentId)) return

    apiMutate(
      () =>
        devopnessApi.environments.servers.addEnvironmentServer(
          environmentId,
          data
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
    isSubmitting: isMutating,
    add,
  }
}

export { useServers }
