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
  const { data, error } = useSWR<ApiResponse<SdkModels.SslCertificate>>(
    useSWRKey,
    fetcher,
    options
  )

  const remove = async (
    sslCertificateIdParsed: number,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError?: (
      response: SdkExceptions.ApiError<SdkModels.SourceProvider>
    ) => void
  ) => {
    try {
      setIsRemoving(true)
      const response = await devopnessApi.sslCertificates.deleteSslCertificate(
        sslCertificateIdParsed
      )

      setIsRemoving(false)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>

      notifyError(error.message)
      setIsRemoving(false)

      callbackError && callbackError(error)
    }
  }

  return {
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    sslCertificate: data?.data,
    isRemoving,
    remove,
  }
}
