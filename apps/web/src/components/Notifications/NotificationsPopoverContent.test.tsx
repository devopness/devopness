import { SdkModels } from '@devopness/sdk-js'
import { fireEvent, render, screen, within } from 'tests-utils/custom-render'

import { NotificationsPopoverContent } from './NotificationsPopoverContent'
import { makeFeedAction } from './testFixtures'

jest.mock('src/hooks/useNotificationFeed', () => ({
  ...jest.requireActual('src/hooks/useNotificationFeed'),
  useNotificationFeed: jest.fn(),
}))

const useNotificationFeedMock = jest.requireMock(
  'src/hooks/useNotificationFeed'
).useNotificationFeed as jest.Mock

const makeAction = (
  id: number,
  createdAt: string,
  status:
    | SdkModels.ActionStatus.Failed
    | SdkModels.ActionStatus.InProgress = SdkModels.ActionStatus.Failed
) =>
  makeFeedAction({
    id,
    status,
    created_at: createdAt,
    url_web_permalink: `https://app.devopness.com/actions/${id}`,
    resource: { type: 'application', data: { name: `app-${id}` } } as never,
  })

describe('NotificationsPopoverContent', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date('2026-07-15T12:00:00.000Z'))
  })

  afterEach(() => {
    jest.useRealTimers()
    jest.clearAllMocks()
  })

  it('shows a loading state while the feed is loading', () => {
    useNotificationFeedMock.mockReturnValue({
      failures: [],
      inProgress: [],
      isLoading: true,
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('Loading…')).toBeInTheDocument()
  })

  it('shows the loading state even when stale cached items exist from a prior fetch', () => {
    useNotificationFeedMock.mockReturnValue({
      failures: [
        makeAction(1, '2026-07-15T10:00:00.000Z'),
      ],
      inProgress: [],
      isLoading: true,
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('Loading…')).toBeInTheDocument()
    expect(screen.queryByText('app-1')).not.toBeInTheDocument()
  })

  it('shows an empty state when there are no failures or in-progress actions', () => {
    useNotificationFeedMock.mockReturnValue({
      failures: [],
      inProgress: [],
      isLoading: false,
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('All clear')).toBeInTheDocument()
  })

  it('groups items into Today, This Week and Earlier sections', () => {
    useNotificationFeedMock.mockReturnValue({
      failures: [
        makeAction(1, '2026-07-15T10:00:00.000Z'), // 2h ago -> Today
        makeAction(2, '2026-07-12T12:00:00.000Z'), // 3 days ago -> This Week
        makeAction(3, '2026-06-01T12:00:00.000Z'), // over a month ago -> Earlier
      ],
      inProgress: [],
      isLoading: false,
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    // Assert each item is nested under its own section, not just present
    // somewhere in the page (a grouping regression that dumped everything
    // into one bucket would still pass a flat "is this text present" check).
    const todaySection = screen.getByText('Today').parentElement as HTMLElement
    const thisWeekSection = screen.getByText('This Week')
      .parentElement as HTMLElement
    const earlierSection = screen.getByText('Earlier')
      .parentElement as HTMLElement

    expect(within(todaySection).getByText('app-1')).toBeInTheDocument()
    expect(within(todaySection).queryByText('app-2')).not.toBeInTheDocument()
    expect(within(todaySection).queryByText('app-3')).not.toBeInTheDocument()

    expect(within(thisWeekSection).getByText('app-2')).toBeInTheDocument()
    expect(within(thisWeekSection).queryByText('app-1')).not.toBeInTheDocument()
    expect(within(thisWeekSection).queryByText('app-3')).not.toBeInTheDocument()

    expect(within(earlierSection).getByText('app-3')).toBeInTheDocument()
    expect(within(earlierSection).queryByText('app-1')).not.toBeInTheDocument()
    expect(within(earlierSection).queryByText('app-2')).not.toBeInTheDocument()
  })

  it('sorts failed items before in-progress items within the same period, even when the in-progress item is more recent', () => {
    useNotificationFeedMock.mockReturnValue({
      failures: [
        makeAction(
          1,
          '2026-07-15T08:00:00.000Z',
          SdkModels.ActionStatus.Failed
        ),
      ],
      inProgress: [
        makeAction(
          2,
          '2026-07-15T11:00:00.000Z',
          SdkModels.ActionStatus.InProgress
        ),
      ],
      isLoading: false,
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    const todaySection = screen.getByText('Today').parentElement as HTMLElement
    const names = within(todaySection)
      .getAllByText(/^app-/)
      .map((el) => el.textContent)

    expect(names).toEqual([
      'app-1',
      'app-2',
    ])
  })

  it('places an item exactly 24h old in This Week, not Today', () => {
    useNotificationFeedMock.mockReturnValue({
      failures: [
        makeAction(1, '2026-07-14T12:00:00.000Z'),
      ], // exactly 24h ago
      inProgress: [],
      isLoading: false,
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('This Week')).toBeInTheDocument()
    expect(screen.queryByText('Today')).not.toBeInTheDocument()
  })

  it('places an item exactly 7 days old in Earlier, not This Week', () => {
    useNotificationFeedMock.mockReturnValue({
      failures: [
        makeAction(1, '2026-07-08T12:00:00.000Z'),
      ], // exactly 24*7h ago
      inProgress: [],
      isLoading: false,
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('Earlier')).toBeInTheDocument()
    expect(screen.queryByText('This Week')).not.toBeInTheDocument()
  })

  it('omits sections that have no items', () => {
    useNotificationFeedMock.mockReturnValue({
      failures: [
        makeAction(1, '2026-07-15T10:00:00.000Z'),
      ],
      inProgress: [],
      isLoading: false,
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('Today')).toBeInTheDocument()
    expect(screen.queryByText('This Week')).not.toBeInTheDocument()
    expect(screen.queryByText('Earlier')).not.toBeInTheDocument()
  })

  it('calls onClose when the close button is clicked', () => {
    const onClose = jest.fn()
    useNotificationFeedMock.mockReturnValue({
      failures: [],
      inProgress: [],
      isLoading: false,
    })

    render(<NotificationsPopoverContent onClose={onClose} />)
    fireEvent.click(screen.getByLabelText('Close notifications'))

    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
