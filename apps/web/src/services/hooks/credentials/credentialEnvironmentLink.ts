import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/typeGuards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'

const fetcher = ([parentResourceId, page, perPage, provider, type]: [
  number,
  number?,
  number?,
  string?,
  string?,
]) =>
  devopnessApi.credentials.listEnvironmentCredentials(
    parentResourceId,
    page,
    perPage,
    provider as SdkModels.ProviderCode | undefined,
    type as SdkModels.ProviderType | undefined
  )

interface CredentialEnvironmentLinkDataProps {
  credentialId?: number
  environmentId?: number | null | undefined
  page?: number
  perPage?: number
  provider?: string
  type?: `${'cloud' | 'source'}_provider`
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useCredentialEnvironmentLink({
  environmentId,
  page,
  perPage,
  options = {},
  provider,
  type,
}: CredentialEnvironmentLinkDataProps = {}) {
  const { apiMutate, isMutating } = useHandleApiMutate()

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

  const link = async (
    { credentialId, environmentId }: CredentialEnvironmentLinkDataProps,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.credentials.linkCredentialToEnvironment>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(credentialId) || !isDefined(environmentId)) return

    apiMutate(
      () =>
        devopnessApi.credentials.linkCredentialToEnvironment(
          credentialId,
          environmentId
        ),
      callbackSuccess,
      callbackError
    )
  }

  const unlink = async (
    { credentialId, environmentId }: CredentialEnvironmentLinkDataProps,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.credentials.unlinkCredentialFromEnvironment
        >
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    if (!isDefined(credentialId) || !isDefined(environmentId)) return

    apiMutate(
      () =>
        devopnessApi.credentials.unlinkCredentialFromEnvironment(
          credentialId,
          environmentId
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    pageCount: data?.pageCount ?? 0,
    isLinking: isMutating,
    isUnlinking: isMutating,
    link,
    unlink,
  }
}

export { useCredentialEnvironmentLink }
