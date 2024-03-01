import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async (_key: string, page: number) =>
  devopnessApi.projects.listProjects(page)

type UseProjectsProps = {
  shouldFetch?: boolean
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useProjects(props?: UseProjectsProps) {
  const { shouldFetch = true, page, options = {} } = props ?? {}
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(shouldFetch, [
      `/projects?page=${page}`,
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

export default useProjects
export { useProjects }
