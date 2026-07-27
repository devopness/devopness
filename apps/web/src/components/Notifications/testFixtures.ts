import type { SdkModels } from '@devopness/sdk-js'
import type {
  CreditWarning,
  FeedAction,
  FeedItem,
} from 'src/hooks/useNotificationFeed'

function makeFeedAction(overrides: Partial<FeedAction> = {}): FeedAction {
  return {
    id: 1,
    status: 'failed',
    status_human_readable: 'Failed',
    type_human_readable: 'Deploy',
    url_web_permalink: 'https://app.devopness.com/actions/1',
    created_at: '2026-07-15T11:30:00.000Z',
    resource: {
      type: 'application',
      data: { name: 'my-api' },
    },
    environment: null,
    project: null,
    ...overrides,
  } as unknown as FeedAction
}

function makeInvitation(
  overrides: Partial<SdkModels.TeamInvitationRelation> = {}
): SdkModels.TeamInvitationRelation {
  return {
    id: 'invitation-1',
    type: 'private' as SdkModels.TeamInvitationType,
    email: 'jane@example.com',
    status: 'pending' as SdkModels.TeamInvitationStatus,
    status_human_readable: 'Pending',
    public_accept_url: null,
    accepted_from_ip: null,
    created_by_user: { id: 1, name: 'Jane Doe' } as SdkModels.UserRelation,
    team: { id: 1, name: 'Platform Team' } as SdkModels.TeamRelation,
    organization: null,
    accepted_at: null,
    expires_at: '2026-08-01T00:00:00.000Z',
    created_at: '2026-07-15T11:30:00.000Z',
    updated_at: '2026-07-15T11:30:00.000Z',
    ...overrides,
  }
}

function makeCreditWarning(
  overrides: Partial<CreditWarning> = {}
): CreditWarning {
  return {
    severity: 'warning',
    credits: { limit: 1000, used: 850, remaining: 150 },
    billingPeriodEndsAt: '2026-08-01T00:00:00.000Z',
    ...overrides,
  }
}

/** Wraps `makeCreditWarning()` into the `FeedItem` envelope the hook returns. */
function makeCreditWarningItem(
  overrides: Partial<CreditWarning> = {}
): Extract<FeedItem, { kind: 'creditWarning' }> {
  return {
    kind: 'creditWarning',
    created_at: '2026-07-15T11:30:00.000Z',
    creditWarning: makeCreditWarning(overrides),
  }
}

export {
  makeCreditWarning,
  makeCreditWarningItem,
  makeFeedAction,
  makeInvitation,
}
