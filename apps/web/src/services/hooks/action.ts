import type { SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useProfile } from 'src/app/redux/profile'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (actionId: string) => {
  return devopnessApi.actions.getAction(parseInt(actionId))
}

const useAction = (
  actionId: string | undefined | null = null,
  options: SWRConfiguration = {}
) => {
  const { profile } = useProfile()
  const profileId = profile?.data?.id
  const fetchId = actionId && [
    actionId.toString(),
    profileId,
  ]
  const { data, error, isValidating } = useSWR(fetchId, fetcher, options)
  return {
    openedAction: data?.data as SdkModels.Action,
    isLoading: !error && !data?.data,
    isValidating: isValidating,
    isError: error,
  }
}

export default useAction
