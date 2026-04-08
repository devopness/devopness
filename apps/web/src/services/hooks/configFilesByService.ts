import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async ([
  _key,
  serviceId,
  currentPage,
]: [
  string,
  number,
  number,
]) =>
  await devopnessApi.services.variables.listServiceVariables(
    serviceId,
    currentPage
  )

function useConfigFilesByService(
  serviceId: number | undefined,
  currentPage: number | null | undefined,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    serviceId && currentPage
      ? [
          `services/${serviceId}/variables?page=${currentPage}`,
          serviceId,
          currentPage,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    data: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    mutate,
  }
}

export default useConfigFilesByService
