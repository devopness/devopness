import { useState } from 'react'

import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'
import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (sslCertificateId: number) =>
  devopnessApi.sslCertificates.getSslCertificate(sslCertificateId)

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
    ApiResponse<SdkModels.SslCertificate>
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

  return {
    data: data?.data as SdkModels.SslCertificate,
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    sslCertificate: data?.data,
    isValidating,
    isRemovin: isMutating,
    remove,
  }
}
