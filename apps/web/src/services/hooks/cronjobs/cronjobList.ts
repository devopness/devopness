import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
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
]) =>
  devopnessApi.cronjobs.listEnvironmentCronJobs(environmentId, page, perPage)

type UseCronjobsProps = {
  environmentId: number | undefined
  page?: number
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useCronJobs({
  environmentId,
  page,
  perPage,
  options = {},
}: UseCronjobsProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(environmentId), [
      environmentId,
      page,
      perPage,
      `/environments/${environmentId}/cronjobs/?page=${page}&perPage=${perPage}`,
    ]),
    fetcher,
    options
  )
  return {
    data: data?.data ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    pageCount: data?.pageCount ?? 0,
  }
}

export { useCronJobs }
