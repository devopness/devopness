import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (_key: string, parentResourceId: number, page?: number) =>
  devopnessApi.environments.sslCertificates.listEnvironmentSslCertificates(
    parentResourceId,
    page
  )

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
    // TODO: remove this workaround after API returns issuer_human_readable
    data:
      data?.data.map((data) => ({
        issuer_human_readable: "Let's Encrypt",
        ...data,
      })) ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
  }
}

export { useSslCertificates }
