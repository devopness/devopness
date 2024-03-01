import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (
  _key: string,
  projectId: number,
  page?: number,
  getArchivedEnvironments?: boolean
) =>
  getArchivedEnvironments
    ? devopnessApi.projects.archivedEnvironments.listProjectArchivedEnvironments(
        projectId,
        page
      )
    : devopnessApi.projects.environments.listProjectEnvironments(
        projectId,
        page
      )

interface UseEnvironmentsProps {
  projectId: number | undefined
  page?: number
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
  getArchivedEnvironments?: boolean
}

const useEnvironments = ({
  projectId,
  page,
  options = {},
  getArchivedEnvironments,
}: UseEnvironmentsProps) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(projectId), [
      `/projects/${projectId}/environments${getArchivedEnvironments ? '/archived' : ''}?page=${page}`,
      projectId,
      page,
      getArchivedEnvironments,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data ?? [],
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isValidating: isValidating,
    isError: !!error,
  }
}

export default useEnvironments
export { useEnvironments }
