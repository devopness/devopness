import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  environmentId,
  page,
  perPage,
]: [
  number,
  number?,
  number?,
  string?,
]) => devopnessApi.servers.listEnvironmentServers(environmentId, page, perPage)

type UseServersProps = {
  environmentId: number | undefined
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
  page?: number
  perPage?: number
}

function useServers({
  environmentId,
  page,
  perPage,
  options = {},
}: UseServersProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(environmentId), [
      environmentId,
      page,
      perPage,
      `/environments/${environmentId}/servers?page=${page}&perPage=${perPage}`,
    ]),
    fetcher,
    options
  )
  const { apiMutate, isMutating } = useHandleApiMutate()

  const add = async (
    data: SdkModels.ServerEnvironmentCreate,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.servers.addEnvironmentServer>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(environmentId)) return

    apiMutate(
      () => devopnessApi.servers.addEnvironmentServer(environmentId, data),
      callbackSuccess,
      callbackError
    )
  }

  const convertToHostname = (serverName: string) =>
    devopnessApi.servers.convertToHostname(serverName)

  return {
    add,
    convertToHostname,
    data: data?.data ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isSubmitting: isMutating,
    isValidating,
    pageCount: data?.pageCount ?? 0,
  }
}

export { useServers }
