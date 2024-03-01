import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (_key: string, environmentId: number, page?: number) =>
  devopnessApi.environments.sshKeys.listEnvironmentSshKeys(environmentId, page)

type UseSshKeysProps = {
  environmentId: number | undefined
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useSshKeys({ environmentId, page, options = {} }: UseSshKeysProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(environmentId), [
      `/environments/${environmentId}/sshKeys?page=${page}`,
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

export { useSshKeys }
