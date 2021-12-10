import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import useSwrUtils from 'src/hooks/useSwrUtils'
import { getEnvironemntBreadcrumb } from 'src/hooks/useNavigationOptions'
import useProjects from './projects'
import useProfile from './profile'

const fetcher = async (projectId: number) =>
  devopnessApi.projects.environments.listProjectEnvironments(projectId)

const useEnvironments = (projectId: string) => {
  const { onSuccess } = useSwrUtils()
  const { project } = useProjects(projectId)
  const { profile } = useProfile()
  const profileId = profile?.id

  const { data, error, isValidating } = useSWR(
    project?.data.id ? [projectId.toString(), project?.data.id, profileId] : null,
    fetcher,
    {
      onSuccess: (data) => onSuccess(getEnvironemntBreadcrumb(data, project, profileId)),
    }
  )
  return {
    data: data?.data,
    loading: !error && !data,
    isValidating: isValidating,
    isError: error,
  }
}

export default useEnvironments
