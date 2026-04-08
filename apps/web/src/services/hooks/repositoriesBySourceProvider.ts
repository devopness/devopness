import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = async ([
  credentialId,
  _key,
]: [
  number,
  string?,
]) =>
  devopnessApi.credentials.repositories.listCredentialRepositories(credentialId)

type UseRepositoriesByCredentialProps = {
  credentialId: number | undefined
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useRepositoriesByCredential({
  credentialId,
  options = {},
}: UseRepositoriesByCredentialProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(credentialId), [
      credentialId,
      `/credentials/${credentialId}/repositories`,
    ]),
    fetcher,
    options
  )

  return {
    ...data,
    pageCount: data?.pageCount ?? 0,
    data: data?.data ?? [],
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export { useRepositoriesByCredential }
