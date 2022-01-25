import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import useSwrUtils from 'src/hooks/useSwrUtils'
import { getActionBreadcrumb } from 'src/hooks/useNavigationOptions'
import { useProfile } from 'src/app/redux/profile'

const fetcher = async (actionId: number) => {
  const actions = await devopnessApi.actions.getAction(actionId)
  // TODO: Project data should be fetched from action endpoint
  const project = await devopnessApi.projects.getProject(actions?.data?.project?.id || 0)
  return { actions, project }
}

const useAction = (actionId: number) => {
  const { profile } = useProfile()
  const profileId = profile?.data?.id
  const { onSuccess } = useSwrUtils()

  const { data, error, isValidating } = useSWR(
    [actionId.toString(), profileId],
    fetcher,
    {
      refreshInterval: 10000,
      onSuccess: ({ actions, project }) => onSuccess(getActionBreadcrumb(actions, profileId, project)),
    }
  )
  return {
    openedAction: data?.actions,
    isLoading: !error && !data?.actions,
    isValidating: isValidating,
    isError: error,
  }
}

export default useAction
