import { useState } from 'react'

import { ApiResponse, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'
import int from 'src/utils/int'

const fetcher = async (sslCertificateId: number) =>
  devopnessApi.sslCertificates.getSslCertificate(sslCertificateId)

export const useSslCertificate = (
  sslCertificateId: number | string,
  options: SWRConfiguration = {}
) => {
  const sslCertificateIdParsed = int(sslCertificateId)
  const [isRemoving, setIsRemoving] = useState(false)

  const { data, error } = useSWR<ApiResponse<SdkModels.SslCertificate>>(
    sslCertificateIdParsed
      ? [sslCertificateIdParsed, `ssl-certificate/${sslCertificateIdParsed}`]
      : undefined,
    fetcher,
    options
  )

  const remove = async (
    sslCertificateIdParsed: number,
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError: (error: Error) => void
  ) => {
    setIsRemoving(true)

    try {
      const response = await devopnessApi.sslCertificates.deleteSslCertificate(
        sslCertificateIdParsed
      )

      setIsRemoving(true)

      return callbackSuccess(response as Awaited<any>)
    } catch (err) {
      setIsRemoving(true)

      return callbackError(err as Error)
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
