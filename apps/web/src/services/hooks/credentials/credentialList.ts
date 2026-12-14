import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/typeGuards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([parentResourceId, page, perPage, provider, type]: [
  number | string,
  number?,
  number?,
  string?,
  string?,
]) =>
  devopnessApi.credentials.listOrganizationCredentials(
    String(parentResourceId),
    page,
    perPage,
    provider as SdkModels.ProviderCode | undefined,
    type as SdkModels.ProviderType | undefined
  )

type UseCredentialsProps = {
  organizationId: number | string | undefined
  page?: number
  perPage?: number
  provider?: string
  type?: `${'cloud' | 'source'}_provider`
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useCredentials({
  organizationId,
  page,
  perPage,
  options = {},
  provider,
  type,
}: UseCredentialsProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(organizationId), [
      organizationId,
      page || 1,
      perPage,
      provider,
      type,
      `/organizations/${organizationId}/credentials?provider=${provider}&type=${type}&page=${page}`,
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

export { useCredentials }
