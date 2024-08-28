import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (
  parentResourceId: number,
  page: number,
  perPage: number,
  provider?: string,
  type?: string,
  _key?: string
) =>
  devopnessApi.environments.credentials.listEnvironmentCredentials(
    parentResourceId,
    page,
    perPage,
    provider,
    type
  )

type UseCredentialsProps = {
  environmentId: number | undefined
  page?: number
  perPage?: number
  provider?: string
  type?: `${'cloud' | 'source'}_provider`
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

const DEFAULT_PAGE_SIZE = 50
const FIRST_PAGE_NUMBER = 1

function useCredentials({
  environmentId,
  page = FIRST_PAGE_NUMBER,
  perPage = DEFAULT_PAGE_SIZE,
  options = {},
  provider,
  type,
}: UseCredentialsProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(environmentId), [
      environmentId,
      page,
      perPage,
      provider,
      type,
      `/environments/${environmentId}/credentials?provider=${provider}&type=${type}&page=${page}`,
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

export { useCredentials }
