import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = (ownerSlug?: string, page?: number, perPage?: number) =>
  devopnessApi.projects.listProjects(page, perPage, ownerSlug)

type UseProjectsProps = {
  shouldFetch?: boolean
  ownerSlug?: string
  page?: number
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

function useProjects(props?: UseProjectsProps) {
  let {
    shouldFetch = false,
    ownerSlug,
    page,
    perPage,
    options = {},
  } = props ?? {}

  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(shouldFetch, [
      ownerSlug,
      page,
      perPage,
      `/projects?owner=${ownerSlug}&page=${page}&perPage=${perPage}`,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data ?? [],
    error,
    isError: !!error,
    isLoading: !error && !data,
    isValidating,
    pageCount: data?.pageCount ?? 0,
  }
}

export default useProjects
export { useProjects }
