import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  projectId,
  page,
  perPage,
  getArchivedEnvironments,
]: [
  number,
  number?,
  number?,
  boolean?,
  string?,
]) =>
  getArchivedEnvironments
    ? devopnessApi.projects.archivedEnvironments.listProjectArchivedEnvironments(
        projectId,
        page,
        perPage
      )
    : devopnessApi.projects.environments.listProjectEnvironments(
        projectId,
        page,
        perPage
      )

interface UseEnvironmentsProps {
  projectId: number | undefined
  page?: number
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
  getArchivedEnvironments?: boolean
}

const useEnvironments = ({
  projectId,
  page,
  perPage,
  options = {},
  getArchivedEnvironments,
}: UseEnvironmentsProps) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(projectId), [
      projectId,
      page,
      perPage,
      getArchivedEnvironments,
      `/projects/${projectId}/environments${getArchivedEnvironments ? '/archived' : ''}?page=${page}&perPage=${perPage}`,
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

export default useEnvironments
export { useEnvironments }
