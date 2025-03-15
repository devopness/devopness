import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (environmentId: number, page?: number, perPage?: number) =>
  devopnessApi.environments.sshKeys.listEnvironmentSshKeys(
    environmentId,
    page,
    perPage
  )

type UseSshKeysProps = {
  environmentId: number | undefined
  page?: number
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useSshKeys({
  environmentId,
  page,
  perPage,
  options = {},
}: UseSshKeysProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(environmentId), [
      environmentId,
      page,
      perPage,
      `/environments/${environmentId}/sshKeys?page=${page}&perPage=${perPage}`,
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

export { useSshKeys }
