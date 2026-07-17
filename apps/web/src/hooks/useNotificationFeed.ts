import type { SdkModels } from '@devopness/sdk-js'
import { orderBy, uniqBy } from 'lodash'
import { useActions } from 'src/services/hooks/actions'

type FeedAction = NonNullable<ReturnType<typeof useActions>['data']>[number]

function isFailedAction(action: FeedAction) {
  return action.status === ('failed' satisfies `${SdkModels.ActionStatus}`)
}

function resourceActionKey(action: FeedAction) {
  // Some actions aren't tied to a concrete resource (e.g. org/pipeline-level
  // actions). Fall back to the action's own id so it's never accidentally
  // merged with (or crashes on) another action.
  if (!action.resource) return `action:${action.id}`

  return `${action.resource.type}:${action.resource.id}:${action.type}`
}

function actionTimestamp(action: FeedAction) {
  const time = new Date(action.created_at).getTime()
  // A malformed/missing created_at must never outrank a real timestamp when
  // picking the "latest" action for a resource — treat it as the oldest.
  return Number.isNaN(time) ? -Infinity : time
}

// These statuses don't tell us anything about whether a resource's problem
// is resolved — a queued/pending retry hasn't run yet, waiting is just a
// concurrency delay, and skipped means the step was bypassed, not fixed.
// They must not be eligible to "win" the per-resource dedup below, or a
// retry that merely got queued would silently hide a still-real failure.
const NON_TERMINAL_STATUSES = [
  'queued',
  'pending',
  'waiting',
  'skipped',
] satisfies `${SdkModels.ActionStatus}`[]

function useNotificationFeed() {
  const { data: apiActions, isLoading } = useActions({ fetch: true })
  const actions = apiActions ?? []

  const dedupCandidates = actions.filter(
    (a) => !(NON_TERMINAL_STATUSES as string[]).includes(a.status)
  )

  // Tie-break equal created_at values by id (always increasing) — the API
  // gives no ordering guarantee, so two actions with the same timestamp
  // must not have their "latest" pick depend on array order.
  const latestPerResource = uniqBy(
    orderBy(
      dedupCandidates,
      [
        actionTimestamp,
        'id',
      ],
      [
        'desc',
        'desc',
      ]
    ),
    resourceActionKey
  )

  const failures = latestPerResource.filter(isFailedAction)
  const inProgress = latestPerResource.filter(
    (a) => a.status === ('in-progress' satisfies `${SdkModels.ActionStatus}`)
  )

  return { failures, inProgress, isLoading }
}

export { actionTimestamp, isFailedAction, useNotificationFeed }
export type { FeedAction }
