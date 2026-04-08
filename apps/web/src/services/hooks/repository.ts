import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = async ([
  repositoryOwner,
  repositoryName,
  credentialId,
  _key,
]: [
  string,
  string,
  number,
  string?,
]) =>
  devopnessApi.credentials.repositories.getCredentialRepository(
    credentialId,
    repositoryName,
    repositoryOwner
  )

type UseRepositoryProps = {
  shouldFetch?: boolean
  credentialId: number | undefined
  /**
   * full name of a source provider repository
   * expected format: {repositoryOwner}/{repositoryName}
   */
  repository:
    | `${string}/${string}`
    | Omit<string, `${string}/${string}`>
    | undefined
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useRepository({
  shouldFetch = true,
  credentialId,
  repository,
  options = {},
}: UseRepositoryProps) {
  const repositoryOwner = repository?.split('/').at(0) ?? ''
  const repositoryName = repository?.split('/').at(1) ?? ''

  const { data, error } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(
      !!shouldFetch && !!credentialId && !!repositoryName && !!repositoryOwner,
      [
        repositoryOwner,
        repositoryName,
        credentialId,
        `credentials/${credentialId}/repository/${repositoryOwner}/${repositoryName}`,
      ]
    ),
    fetcher,
    options
  )

  return {
    data: data?.data,
    isLoading: !error && !data,
    isError: !!error,
    error,
  }
}

export { fetcher, useRepository }
