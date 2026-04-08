import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  parentResourceId,
  page,
  perPage,
]: [
  number,
  number?,
  number?,
]) =>
  devopnessApi.sslCertificates.listEnvironmentSslCertificates(
    parentResourceId,
    page,
    perPage
  )

type UseSslCertificatesProps = {
  environmentId: number | undefined
  page?: number
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useSslCertificates({
  environmentId,
  page,
  perPage,
  options = {},
}: UseSslCertificatesProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(environmentId), [
      environmentId,
      page,
      perPage,
      `/environments/${environmentId}/ssl-certificates?page=${page}&perPage=${perPage}`,
    ]),
    fetcher,
    options
  )

  return {
    // TODO: remove this workaround after API returns issuer_human_readable
    data:
      data?.data.map((data) => ({
        issuer_human_readable: "Let's Encrypt",
        ...data,
      })) ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    pageCount: data?.pageCount ?? 0,
  }
}

export { useSslCertificates }
