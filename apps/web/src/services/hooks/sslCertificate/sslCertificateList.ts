import type { SdkModels } from '@devopness/sdk-js'
import parseLinkHeader from 'parse-link-header'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

// import devopnessApi from 'src/services/devopness/api'
import { hasAccessCookie as getAccessCookie } from 'src/helpers/cookie'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (_key: string, parentResourceId: number, page?: number) => {
  /**
   * TODO: update fetcher to use `devopnessAPI` after listEnvironmentSslCertificates is added
   */
  const fetchURL = new URL(
    `environments/${parentResourceId}/ssl-certificates?page=${page ?? 1}`,
    process.env.DEVOPNESS_URL_API
  )
  return fetch(fetchURL, {
    headers: {
      authorization: `Bearer ${getAccessCookie()}`,
    },
  }).then(async (response) => {
    const linkHeader = parseLinkHeader(
      'link' in response.headers ? (response.headers.link as string) : ''
    )
    const pageCount = Number(linkHeader?.last?.page) || 1
    const data = (await response.json()) as SdkModels.SslCertificateRelation[]

    return { data, pageCount, status: response.status }
  })
}

type UseSslCertificatesProps = {
  environmentId: number | undefined
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useSslCertificates({
  environmentId,
  page,
  options = {},
}: UseSslCertificatesProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(environmentId), [
      `/environments/${environmentId}/ssl-certificates?page=${page}`,
      environmentId,
      page,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
  }
}

export { useSslCertificates }
