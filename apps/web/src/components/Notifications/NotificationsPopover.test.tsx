import { fireEvent, render, screen, waitFor } from 'tests-utils/custom-render'

import { NotificationsPopover } from './NotificationsPopover'

jest.mock('src/hooks/useNotificationFeed', () => ({
  ...jest.requireActual('src/hooks/useNotificationFeed'),
  useNotificationFeed: jest.fn(),
}))

const useNotificationFeedMock = jest.requireMock(
  'src/hooks/useNotificationFeed'
).useNotificationFeed as jest.Mock

const makeFailures = (count: number) =>
  Array.from({ length: count }, (_, i) => ({ id: i }))

const mockFeed = (overrides: {
  failures?: unknown[]
  inProgress?: unknown[]
  invitations?: unknown[]
  isLoading?: boolean
}) =>
  useNotificationFeedMock.mockReturnValue({
    failures: [],
    inProgress: [],
    invitations: [],
    mutateInvitations: jest.fn(),
    isLoading: false,
    ...overrides,
  })

const expectVisible = (testId: string) =>
  expect(screen.getByTestId(testId)).toHaveStyle({ opacity: 1 })
const expectHidden = (testId: string) =>
  expect(screen.getByTestId(testId)).toHaveStyle({ opacity: 0 })

// @devopness/ui-react's Tooltip renders its `title` as the aria-label of a
// wrapping <span data-testid="tooltip">, not on the button itself (the
// button's own aria-label is the static 'Notifications' string).
const tooltipText = () =>
  screen.getByTestId('tooltip').getAttribute('aria-label')

describe('NotificationsPopover', () => {
  afterEach(() => {
    jest.clearAllMocks()
  })

  it('renders no badge when there are no failures, in-progress actions or invitations', () => {
    mockFeed({})

    render(<NotificationsPopover />)

    expect(
      screen.getByRole('button', { name: 'Notifications' })
    ).toBeInTheDocument()
    expect(screen.queryByTestId('badge-dot')).not.toBeInTheDocument()
    expect(screen.queryByTestId('badge-spinner')).not.toBeInTheDocument()
    expect(screen.queryByTestId('badge-invitation')).not.toBeInTheDocument()
  })

  it('shows the failure count as a visible badge', () => {
    mockFeed({ failures: makeFailures(3) })

    render(<NotificationsPopover />)

    expect(screen.getByText('3')).toBeInTheDocument()
    expectVisible('badge-dot')
    expectHidden('badge-spinner')
  })

  it('caps the badge at 99+', () => {
    mockFeed({ failures: makeFailures(150) })

    render(<NotificationsPopover />)

    expect(screen.getByText('99+')).toBeInTheDocument()
  })

  it('shows the spinner (not the count) when only in-progress actions exist', () => {
    mockFeed({ inProgress: makeFailures(2) })

    render(<NotificationsPopover />)

    expectHidden('badge-dot')
    expectVisible('badge-spinner')
  })

  it('prioritizes the failure badge over the in-progress spinner, hiding (not unmounting) the spinner', () => {
    mockFeed({ failures: makeFailures(1), inProgress: makeFailures(5) })

    render(<NotificationsPopover />)

    expect(screen.getByText('1')).toBeInTheDocument()
    expectVisible('badge-dot')
    expect(screen.getByTestId('badge-spinner')).toBeInTheDocument()
    expectHidden('badge-spinner')
  })

  it('cross-fades from the failure badge to the spinner in place, instead of jumping position/size on the swap', () => {
    mockFeed({ failures: makeFailures(1), inProgress: makeFailures(1) })

    const { rerender } = render(<NotificationsPopover />)

    const dot = screen.getByTestId('badge-dot')
    const spinner = screen.getByTestId('badge-spinner')
    expectVisible('badge-dot')
    expectHidden('badge-spinner')
    expect(dot).toHaveStyle({ top: '2px', right: '2px' })
    expect(spinner).toHaveStyle({ top: '2px', right: '2px' })

    // The one failure resolves; the in-progress action is still running.
    mockFeed({ failures: [], inProgress: makeFailures(1) })
    rerender(<NotificationsPopover />)

    expect(screen.getByTestId('badge-dot')).toBe(dot)
    expect(screen.getByTestId('badge-spinner')).toBe(spinner)
    expectHidden('badge-dot')
    expectVisible('badge-spinner')
    expect(dot).toHaveTextContent('1')
  })

  it("doesn't mount the spinner's animated icon while there's nothing in progress to show, even while a failure badge is visible", () => {
    mockFeed({ failures: makeFailures(1) })

    render(<NotificationsPopover />)

    expect(screen.getByTestId('badge-spinner')).toBeEmptyDOMElement()
  })

  it.each([
    [
      0,
      0,
      'Notifications',
    ],
    [
      1,
      0,
      '1 failed action',
    ],
    [
      3,
      0,
      '3 failed actions',
    ],
    [
      0,
      1,
      '1 action in progress',
    ],
    [
      0,
      4,
      '4 actions in progress',
    ],
    [
      2,
      5,
      '2 failed · 5 in progress',
    ],
  ])(
    'sets the tooltip text for %i failures and %i in-progress actions',
    (failureCount, inProgressCount, expected) => {
      mockFeed({
        failures: makeFailures(failureCount),
        inProgress: makeFailures(inProgressCount),
      })

      render(<NotificationsPopover />)

      expect(tooltipText()).toBe(expected)
    }
  )

  it('opens the panel when the bell button is clicked, and its own aria-expanded reflects the open state', async () => {
    mockFeed({})

    render(<NotificationsPopover />)

    const bellButton = screen.getByRole('button', { name: 'Notifications' })
    expect(bellButton).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('No alerts')).not.toBeInTheDocument()

    fireEvent.click(bellButton)

    expect(bellButton).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() =>
      expect(screen.getByText('No alerts')).toBeInTheDocument()
    )
  })

  it('closes the panel when Escape is pressed, via the real Popover onClose wiring', async () => {
    mockFeed({})

    render(<NotificationsPopover />)

    const bellButton = screen.getByRole('button', { name: 'Notifications' })
    fireEvent.click(bellButton)
    await waitFor(() =>
      expect(screen.getByText('No alerts')).toBeInTheDocument()
    )

    fireEvent.keyDown(screen.getByText('No alerts'), {
      key: 'Escape',
      code: 'Escape',
    })

    await waitFor(() =>
      expect(screen.queryByText('No alerts')).not.toBeInTheDocument()
    )
    expect(bellButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('shows the invitation badge (not the failure/spinner badges) when only invitations exist', () => {
    mockFeed({ invitations: makeFailures(2) })

    render(<NotificationsPopover />)

    expectHidden('badge-dot')
    expectHidden('badge-spinner')
    expect(screen.getByTestId('badge-invitation')).toBeInTheDocument()
    expect(screen.getByTestId('badge-invitation')).toHaveStyle({ opacity: 1 })
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('prioritizes the failure badge over the invitation badge', () => {
    mockFeed({ failures: makeFailures(1), invitations: makeFailures(3) })

    render(<NotificationsPopover />)

    expect(screen.getByTestId('badge-dot')).toHaveStyle({ opacity: 1 })
    expect(screen.getByTestId('badge-invitation')).toHaveStyle({ opacity: 0 })
  })

  it('prioritizes the in-progress spinner over the invitation badge', () => {
    mockFeed({ inProgress: makeFailures(1), invitations: makeFailures(3) })

    render(<NotificationsPopover />)

    expect(screen.getByTestId('badge-spinner')).toHaveStyle({ opacity: 1 })
    expect(screen.getByTestId('badge-invitation')).toHaveStyle({ opacity: 0 })
  })

  it('freezes the invitation count while fading out, instead of jumping to 0 mid-transition', () => {
    mockFeed({ invitations: makeFailures(2) })

    const { rerender } = render(<NotificationsPopover />)
    expect(screen.getByTestId('badge-invitation')).toHaveTextContent('2')

    // A failure now takes priority, so the invitation badge fades out (but
    // the container stays mounted, since the failure badge needs it).
    mockFeed({ failures: makeFailures(1), invitations: [] })
    rerender(<NotificationsPopover />)

    expect(screen.getByTestId('badge-invitation')).toHaveStyle({ opacity: 0 })
    expect(screen.getByTestId('badge-invitation')).toHaveTextContent('2')
  })

  it('sets the tooltip text for invitation-only state', () => {
    mockFeed({ invitations: makeFailures(1) })

    render(<NotificationsPopover />)

    expect(tooltipText()).toBe('1 team invitation')
  })
})
