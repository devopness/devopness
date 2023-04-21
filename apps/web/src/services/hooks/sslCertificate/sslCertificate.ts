import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (sslCertificateId: number) =>
  devopnessApi.sslCertificates.getSslCertificate(sslCertificateId)

export const useSslCertificate = (
  sslCertificateId?: number,
  options: SWRConfiguration = {}
) => {
  const [isRemoving, setIsRemoving] = useState(false)
  const { notifyError } = useNotifications()
  const useSWRKey = sslCertificateId
    ? [sslCertificateId, `ssl-certificate/${sslCertificateId}`]
    : undefined
  const { data, error, isValidating } = useSWR<
    ApiResponse<SdkModels.SslCertificate>
  >(useSWRKey, fetcher, options)

  const remove = async (
    data: { resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    try {
      const { resourceId: sslCertificateId } = data
      setIsRemoving(true)
      const response = await devopnessApi.sslCertificates.deleteSslCertificate(
        sslCertificateId
      )

      setIsRemoving(false)

      return callbackSuccess(response)
    } catch (err) {
      const error = err as SdkExceptions.ApiError<any>

      notifyError(error.message)
      setIsRemoving(false)

      callbackError && callbackError(error)
    }
  }

  return {
    data: data?.data as SdkModels.SslCertificate,
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    sslCertificate: data?.data,
    isValidating,
    isRemoving,
    remove,
  }
}
