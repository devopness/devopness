import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (_key: string, environmentId: number, page?: number) =>
  devopnessApi.environments.daemons.listEnvironmentDaemons(environmentId, page)

type UseDaemonsProps = {
  environmentId: number | undefined
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useDaemons({ environmentId, page, options = {} }: UseDaemonsProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(environmentId), [
      `/environments/${environmentId}/daemons/?page=${page}`,
      environmentId,
      page,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    error,
  }
}

export { useDaemons }
