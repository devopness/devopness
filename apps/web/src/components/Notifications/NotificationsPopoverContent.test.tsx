import { SdkModels } from '@devopness/sdk-js'
import { fireEvent, render, screen, within } from 'tests-utils/custom-render'

import { NotificationsPopoverContent } from './NotificationsPopoverContent'
import {
  makeCreditWarningItem,
  makeFeedAction,
  makeInvitation,
} from './testFixtures'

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

const mockFeed = (overrides: {
  failures?: ReturnType<typeof makeAction>[]
  inProgress?: ReturnType<typeof makeAction>[]
  invitations?: ReturnType<typeof makeInvitation>[]
  creditWarning?: ReturnType<typeof makeCreditWarningItem> | null
  isLoading?: boolean
}) =>
  useNotificationFeedMock.mockReturnValue({
    failures: [],
    inProgress: [],
    invitations: [],
    creditWarning: null,
    mutateInvitations: jest.fn(),
    isLoading: false,
    ...overrides,
  })

const goToInvitationsTab = () =>
  fireEvent.click(screen.getByText('Invitations'))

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
    mockFeed({ isLoading: true })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('Loading…')).toBeInTheDocument()
  })

  it('shows the loading state even when stale cached items exist from a prior fetch', () => {
    mockFeed({
      failures: [
        makeAction(1, '2026-07-15T10:00:00.000Z'),
      ],
      isLoading: true,
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('Loading…')).toBeInTheDocument()
    expect(screen.queryByText('app-1')).not.toBeInTheDocument()
  })

  it('defaults to the Alerts tab, showing "No alerts" when there are none', () => {
    mockFeed({})

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('No alerts')).toBeInTheDocument()
  })

  it('groups items into Today, This Week and Earlier sections', () => {
    mockFeed({
      failures: [
        makeAction(1, '2026-07-15T10:00:00.000Z'), // 2h ago -> Today
        makeAction(2, '2026-07-12T12:00:00.000Z'), // 3 days ago -> This Week
        makeAction(3, '2026-06-01T12:00:00.000Z'), // over a month ago -> Earlier
      ],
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
    mockFeed({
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
    mockFeed({
      failures: [
        makeAction(1, '2026-07-14T12:00:00.000Z'),
      ], // exactly 24h ago
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('This Week')).toBeInTheDocument()
    expect(screen.queryByText('Today')).not.toBeInTheDocument()
  })

  it('places an item exactly 7 days old in Earlier, not This Week', () => {
    mockFeed({
      failures: [
        makeAction(1, '2026-07-08T12:00:00.000Z'),
      ], // exactly 24*7h ago
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('Earlier')).toBeInTheDocument()
    expect(screen.queryByText('This Week')).not.toBeInTheDocument()
  })

  it('omits sections that have no items', () => {
    mockFeed({
      failures: [
        makeAction(1, '2026-07-15T10:00:00.000Z'),
      ],
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    expect(screen.getByText('Today')).toBeInTheDocument()
    expect(screen.queryByText('This Week')).not.toBeInTheDocument()
    expect(screen.queryByText('Earlier')).not.toBeInTheDocument()
  })

  it('calls onClose when the close button is clicked', () => {
    const onClose = jest.fn()
    mockFeed({})

    render(<NotificationsPopoverContent onClose={onClose} />)
    fireEvent.click(screen.getByLabelText('Close notifications'))

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  describe('tabs', () => {
    it('hides invitations under the Alerts tab (the default) even when both exist', () => {
      mockFeed({
        failures: [
          makeAction(1, '2026-07-15T10:00:00.000Z'),
        ],
        invitations: [
          makeInvitation({
            id: 'inv-1',
            team: { id: 1, name: 'Platform Team' } as never,
          }),
        ],
      })

      render(<NotificationsPopoverContent onClose={jest.fn()} />)

      expect(screen.getByText('app-1')).toBeInTheDocument()
      expect(screen.queryByText('Platform Team')).not.toBeInTheDocument()
    })

    it('shows only invitations, hiding actions, after switching to the Invitations tab', () => {
      mockFeed({
        failures: [
          makeAction(1, '2026-07-15T10:00:00.000Z'),
        ],
        invitations: [
          makeInvitation({
            id: 'inv-1',
            team: { id: 1, name: 'Platform Team' } as never,
          }),
        ],
      })

      render(<NotificationsPopoverContent onClose={jest.fn()} />)
      goToInvitationsTab()

      expect(
        screen.getByText('Platform Team', { exact: false })
      ).toBeInTheDocument()
      expect(screen.queryByText('app-1')).not.toBeInTheDocument()
    })

    it('shows "No pending invitations" on the Invitations tab when there are none', () => {
      mockFeed({
        failures: [
          makeAction(1, '2026-07-15T10:00:00.000Z'),
        ],
      })

      render(<NotificationsPopoverContent onClose={jest.fn()} />)
      goToInvitationsTab()

      expect(screen.getByText('No pending invitations')).toBeInTheDocument()
      expect(screen.queryByText('app-1')).not.toBeInTheDocument()
    })

    it('shows a credit warning under the Alerts tab, not Invitations', () => {
      mockFeed({
        creditWarning: makeCreditWarningItem({ severity: 'warning' }),
        invitations: [
          makeInvitation({ id: 'inv-1' }),
        ],
      })

      render(<NotificationsPopoverContent onClose={jest.fn()} />)

      expect(
        screen.getByText("You've used 85% of your credits")
      ).toBeInTheDocument()

      goToInvitationsTab()
      expect(
        screen.queryByText("You've used 85% of your credits")
      ).not.toBeInTheDocument()
    })

    it('switches back to the Alerts tab', () => {
      mockFeed({
        failures: [
          makeAction(1, '2026-07-15T10:00:00.000Z'),
        ],
        invitations: [
          makeInvitation({ id: 'inv-1' }),
        ],
      })

      render(<NotificationsPopoverContent onClose={jest.fn()} />)
      goToInvitationsTab()
      fireEvent.click(screen.getByText('Alerts'))

      expect(screen.getByText('app-1')).toBeInTheDocument()
    })
  })

  it('renders a pending invitation with its team name', () => {
    mockFeed({
      invitations: [
        makeInvitation({
          id: 'inv-1',
          team: { id: 1, name: 'Platform Team' } as never,
          created_at: '2026-07-15T10:00:00.000Z',
        }),
      ],
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)
    goToInvitationsTab()

    expect(
      screen.getByText('Platform Team', { exact: false })
    ).toBeInTheDocument()
  })

  it('buckets invitations into Today/This Week/Earlier by created_at, same as actions', () => {
    mockFeed({
      invitations: [
        makeInvitation({
          id: 'inv-1',
          team: { id: 1, name: 'today-team' } as never,
          created_at: '2026-07-15T10:00:00.000Z',
        }),
        makeInvitation({
          id: 'inv-2',
          team: { id: 2, name: 'earlier-team' } as never,
          created_at: '2026-06-01T12:00:00.000Z',
        }),
      ],
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)
    goToInvitationsTab()

    const todaySection = screen.getByText('Today').parentElement as HTMLElement
    const earlierSection = screen.getByText('Earlier')
      .parentElement as HTMLElement

    expect(
      within(todaySection).getByText('today-team', { exact: false })
    ).toBeInTheDocument()
    expect(
      within(earlierSection).getByText('earlier-team', { exact: false })
    ).toBeInTheDocument()
  })

  it('sorts a credit warning after failures/in-progress but before invitations within the same period', () => {
    mockFeed({
      failures: [
        makeAction(1, '2026-07-15T08:00:00.000Z'),
      ],
      inProgress: [
        makeAction(
          2,
          '2026-07-15T09:00:00.000Z',
          SdkModels.ActionStatus.InProgress
        ),
      ],
      creditWarning: makeCreditWarningItem({
        // 2026-07-15T11:30:00.000Z default — most recent by date, but
        // priority must still place it after both action kinds.
      }),
    })

    render(<NotificationsPopoverContent onClose={jest.fn()} />)

    const todaySection = screen.getByText('Today').parentElement as HTMLElement
    const names = within(todaySection)
      .getAllByText(/^app-|^You've used \d+% of your credits$/)
      .map((el) => el.textContent)

    expect(names).toEqual([
      'app-1',
      'app-2',
      "You've used 85% of your credits",
    ])
  })
})
