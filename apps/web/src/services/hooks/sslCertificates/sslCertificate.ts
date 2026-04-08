import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'

const fetcher = async ([
  sslCertificateId,
]: [
  number,
  string?,
]) => devopnessApi.sslCertificates.getSslCertificate(sslCertificateId)

export const useSslCertificate = (
  sslCertificateId?: number,
  options: SWRConfiguration = {}
) => {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const useSWRKey = sslCertificateId
    ? [
        sslCertificateId,
        `ssl-certificate/${sslCertificateId}`,
      ]
    : undefined
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(useSWRKey, fetcher, options)
  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: sslCertificateId } = data
    apiMutate(
      () => devopnessApi.sslCertificates.deleteSslCertificate(sslCertificateId),
      callbackSuccess,
      callbackError
    )
  }

  const create = async (
    {
      environmentId,
      ...data
    }: { environmentId?: number } & Parameters<
      typeof devopnessApi.sslCertificates.addEnvironmentSslCertificate
    >[1],
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.sslCertificates.addEnvironmentSslCertificate
        >
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(environmentId)) return

    apiMutate(
      () =>
        devopnessApi.sslCertificates.addEnvironmentSslCertificate(
          environmentId,
          data
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    // TODO: remove this workaround after API returns issuer_human_readable
    data: isDefined(data)
      ? {
          issuer_human_readable: "Let's Encrypt",
          ...data.data,
        }
      : undefined,
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    sslCertificate: data?.data,
    isSubmitting: isMutating,
    isCreating: isMutating,
    isValidating,
    isRemoving: isMutating,
    remove,
    create,
  }
}
