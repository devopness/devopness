import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (_key: string, environmentId: number, page?: number) =>
  devopnessApi.environments.services.listEnvironmentServices(
    environmentId,
    page
  )

type UseServicesProps = {
  environmentId: number | undefined
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useServices({ environmentId, page, options = {} }: UseServicesProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(environmentId), [
      `/environments/${environmentId}/services?page=${page}`,
      environmentId,
      page,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
  }
}

export { useServices }
