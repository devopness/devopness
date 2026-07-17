import type { SdkModels } from '@devopness/sdk-js'
import { useActions } from 'src/services/hooks/actions'

type FeedAction = NonNullable<ReturnType<typeof useActions>['data']>[number]

function isFailedAction(action: FeedAction) {
  return action.status === ('failed' satisfies `${SdkModels.ActionStatus}`)
}

function useNotificationFeed() {
  const { data: apiActions, isLoading } = useActions({ fetch: true })
  const actions = apiActions ?? []

  const failures = actions.filter(isFailedAction)
  const inProgress = actions.filter(
    (a) => a.status === ('in-progress' satisfies `${SdkModels.ActionStatus}`)
  )

  return { failures, inProgress, isLoading }
}

export { isFailedAction, useNotificationFeed }
export type { FeedAction }
