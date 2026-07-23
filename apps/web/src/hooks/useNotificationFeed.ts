import type { SdkModels } from '@devopness/sdk-js'
import { orderBy, uniqBy } from 'lodash'
import { useActions } from 'src/services/hooks/actions'
import { useUserTeamInvitations } from 'src/services/hooks/userTeamInvitations'
import { mutate as mutateGlobalCache } from 'swr'

type FeedAction = NonNullable<ReturnType<typeof useActions>['data']>[number]
type Invitation = SdkModels.TeamInvitationRelation

type FeedItem =
  | { kind: 'action'; created_at: string; action: FeedAction }
  | { kind: 'invitation'; created_at: string; invitation: Invitation }

// Shared priority order for every notification "kind", most urgent first.
// Both the panel (sorting individual items) and the bell (picking which
// single badge to show) index into this same array, so they can't disagree
// about which kind wins.
const NOTIFICATION_KIND_ORDER = [
  'failure',
  'inProgress',
  'invitation',
] as const
type NotificationKind = (typeof NOTIFICATION_KIND_ORDER)[number]

/** Wraps a `FeedAction` into the discriminated `FeedItem` shape. */
const toActionItem = (action: FeedAction): FeedItem => ({
  kind: 'action',
  created_at: action.created_at,
  action,
})

/** Wraps a team `Invitation` into the discriminated `FeedItem` shape. */
const toInvitationItem = (invitation: Invitation): FeedItem => ({
  kind: 'invitation',
  created_at: invitation.created_at,
  invitation,
})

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

function timestamp(dateString: string) {
  const time = new Date(dateString).getTime()
  // A malformed/missing date must never outrank a real timestamp when
  // picking the "latest" item — treat it as the oldest.
  return Number.isNaN(time) ? -Infinity : time
}

function actionTimestamp(action: FeedAction) {
  return timestamp(action.created_at)
}

function feedItemTimestamp(item: FeedItem) {
  return timestamp(item.created_at)
}

// Every useUserTeamInvitations() call shares this key prefix regardless of
// page/perPage (see userTeamInvitationList.ts). Matching on it lets us
// revalidate ALL of this hook's cache entries at once — e.g. both this
// feed's own call and /profile/teams/invitations's separately-paginated one
// — instead of only the caller's own page, which would leave that other
// page showing a stale "still pending" invitation after an accept/reject.
const TEAM_INVITATIONS_SWR_KEY_PREFIX = '/profile/team-invitations'

/**
 * Revalidates every `useUserTeamInvitations()` SWR cache entry regardless of
 * its page/perPage, so both this feed and `/profile/teams/invitations` pick
 * up an accept/reject immediately instead of one of them going stale.
 */
function mutateAllTeamInvitations() {
  return mutateGlobalCache(
    (key) =>
      Array.isArray(key) &&
      typeof key[2] === 'string' &&
      key[2].startsWith(TEAM_INVITATIONS_SWR_KEY_PREFIX)
  )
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
  const { data: apiActions, isLoading: isLoadingActions } = useActions({
    fetch: true,
  })
  const actions = apiActions ?? []

  const { data: apiInvitations, isLoading: isLoadingInvitations } =
    // Bounded to the first 100 pending invitations instead of paging
    // through all of them — a real notification feed for a single user
    // realistically never has more; revisit with real pagination if that
    // ever stops being true.
    useUserTeamInvitations({ perPage: 100 })

  const invitations = apiInvitations.filter(
    // 'active' is an established membership, not an actionable invite.
    (i) =>
      i.status === ('pending' satisfies `${SdkModels.TeamInvitationStatus}`)
  )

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

  return {
    failures,
    inProgress,
    invitations,
    mutateInvitations: mutateAllTeamInvitations,
    isLoading: isLoadingActions || isLoadingInvitations,
  }
}

export {
  actionTimestamp,
  feedItemTimestamp,
  isFailedAction,
  NOTIFICATION_KIND_ORDER,
  toActionItem,
  toInvitationItem,
  useNotificationFeed,
}
export type { FeedAction, FeedItem, NotificationKind }
