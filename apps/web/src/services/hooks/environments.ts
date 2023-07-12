import useSWR, { SWRConfiguration } from 'swr'

import useProject from './project'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (
  key: string,
  projectId: number,
  page: number,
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
  projectId?: number
  page: number | null
  options?: SWRConfiguration
  getArchivedEnvironments?: boolean
}

const useEnvironments = ({
  projectId,
  page = 1,
  options = {},
  getArchivedEnvironments,
}: UseEnvironmentsProps) => {
  const { data: project } = useProject(projectId, {
    revalidateIfStale: false,
    revalidateOnFocus: false,
  })
  const { data, error, isValidating } = useSWR(
    page && project?.id
      ? [
          `/environments/${
            getArchivedEnvironments ? 'archived' : ''
          }?page=${page}`,
          projectId,
          page,
          getArchivedEnvironments,
        ]
      : null,
    fetcher,
    options
  )
  return {
    data: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isValidating: isValidating,
    isError: error,
  }
}

export default useEnvironments
