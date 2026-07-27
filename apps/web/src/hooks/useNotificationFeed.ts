import type { SdkModels } from '@devopness/sdk-js'
import { orderBy, uniqBy } from 'lodash'
import type { CreditWarningSeverity } from 'src/constants/billing'
import {
  CREDIT_USAGE_CRITICAL_PERCENTAGE,
  CREDIT_USAGE_WARNING_PERCENTAGE,
  getCreditUsagePercentage,
} from 'src/constants/billing'
import { useActions } from 'src/services/hooks/actions'
import { useUserBilling } from 'src/services/hooks/user/userBilling'
import { useUserTeamInvitations } from 'src/services/hooks/userTeamInvitations'
import { mutate as mutateGlobalCache } from 'swr'

type FeedAction = NonNullable<ReturnType<typeof useActions>['data']>[number]
type Invitation = SdkModels.TeamInvitationRelation
type CreditWarning = {
  severity: CreditWarningSeverity
  credits: SdkModels.Credits
  billingPeriodEndsAt: string | undefined
}

type FeedItem =
  | { kind: 'action'; created_at: string; action: FeedAction }
  | { kind: 'invitation'; created_at: string; invitation: Invitation }
  | { kind: 'creditWarning'; created_at: string; creditWarning: CreditWarning }

// Shared priority order for every notification "kind", most urgent first.
// Both the panel (sorting individual items) and the bell (picking which
// single badge to show) index into this same array, so they can't disagree
// about which kind wins.
const NOTIFICATION_KIND_ORDER = [
  'failure',
  'inProgress',
  'creditWarning',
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

/**
 * Derives the credit-usage severity from a subscription's credits, or null
 * when usage is below the warning threshold. Compares the same rounded
 * percentage that gets displayed to the user, so severity and the shown
 * number can never contradict each other at the threshold boundary.
 */
function creditWarningSeverity(
  credits: SdkModels.Credits | undefined
): CreditWarningSeverity | null {
  const usedPercentage = getCreditUsagePercentage(credits)

  if (usedPercentage >= CREDIT_USAGE_CRITICAL_PERCENTAGE) return 'critical'
  if (usedPercentage >= CREDIT_USAGE_WARNING_PERCENTAGE) return 'warning'
  return null
}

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

  // No refreshInterval (unlike BillingSummary's post-payment-redirect poll)
  // and no revalidateOnFocus — this mounts app-wide, and credit usage
  // doesn't change often enough to justify a request on every focus/page.
  const { data: userBilling } = useUserBilling({ revalidateOnFocus: false })
  const credits = userBilling?.active_subscription?.current_balance?.credits
  const severity = creditWarningSeverity(credits)
  // Not included in `isLoading` below — a slower/failed billing fetch
  // should never block the rest of the panel; this item just appears once
  // it resolves.
  const creditWarning: FeedItem | null =
    severity && credits
      ? {
          kind: 'creditWarning',
          // No natural event timestamp exists for a live derived state
          // (unlike an action or invitation) — always "now", so it always
          // sorts into today's bucket, consistent with it being a current
          // condition, not a historical event.
          created_at: new Date().toISOString(),
          creditWarning: {
            severity,
            credits,
            billingPeriodEndsAt:
              userBilling?.active_subscription?.current_balance
                ?.billing_period_ends_at,
          },
        }
      : null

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
    creditWarning,
    mutateInvitations: mutateAllTeamInvitations,
    isLoading: isLoadingActions || isLoadingInvitations,
  }
}

export {
  actionTimestamp,
  creditWarningSeverity,
  feedItemTimestamp,
  isFailedAction,
  NOTIFICATION_KIND_ORDER,
  toActionItem,
  toInvitationItem,
  useNotificationFeed,
}
export type { CreditWarning, FeedAction, FeedItem, NotificationKind }
