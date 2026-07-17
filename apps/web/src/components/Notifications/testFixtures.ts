import type { FeedAction } from 'src/hooks/useNotificationFeed'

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

export { makeFeedAction }
