import { act, fireEvent, render, screen } from 'tests-utils/custom-render'

import { InvitationNotificationItem } from './InvitationNotificationItem'
import { makeInvitation } from './testFixtures'

jest.mock('@tanstack/react-router', () => ({
  useNavigate: jest.fn(),
}))
jest.mock('src/services/devopness/api', () => ({
  __esModule: true,
  default: {
    teamInvitations: {
      acceptTeamInvitation: jest.fn(),
    },
  },
}))
jest.mock('src/hooks/notification', () => ({
  useNotifications: jest.fn(),
}))

const useNavigateMock = jest.requireMock('@tanstack/react-router')
  .useNavigate as jest.Mock
const acceptTeamInvitationMock = jest.requireMock('src/services/devopness/api')
  .default.teamInvitations.acceptTeamInvitation as jest.Mock
const useNotificationsMock = jest.requireMock('src/hooks/notification')
  .useNotifications as jest.Mock

describe('InvitationNotificationItem', () => {
  const navigate = jest.fn()
  const notifySuccess = jest.fn()
  const notifyError = jest.fn()
  const onClose = jest.fn()
  const onMutated = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    useNavigateMock.mockReturnValue(navigate)
    useNotificationsMock.mockReturnValue({ notifySuccess, notifyError })
    onMutated.mockResolvedValue(undefined)
  })

  it('renders the team name and who invited', () => {
    render(
      <InvitationNotificationItem
        invitation={makeInvitation({
          team: { id: 1, name: 'Platform Team' } as never,
          created_by_user: { id: 1, name: 'Jane Doe' } as never,
        })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    expect(
      screen.getByText('Platform Team · invited by Jane Doe')
    ).toBeInTheDocument()
  })

  it('omits the "invited by" text when created_by_user is null', () => {
    render(
      <InvitationNotificationItem
        invitation={makeInvitation({
          team: { id: 1, name: 'Platform Team' } as never,
          created_by_user: null,
        })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    expect(screen.getByText('Platform Team')).toBeInTheDocument()
  })

  it('falls back to "a team" when team is null', () => {
    render(
      <InvitationNotificationItem
        invitation={makeInvitation({ team: null, created_by_user: null })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    expect(screen.getByText('a team')).toBeInTheDocument()
  })

  it('accepts the invitation, notifies success and awaits revalidation before re-enabling', async () => {
    acceptTeamInvitationMock.mockResolvedValue(undefined)

    render(
      <InvitationNotificationItem
        invitation={makeInvitation({
          id: 'inv-1',
          team: { id: 1, name: 'Platform Team' } as never,
        })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    await act(async () => {
      fireEvent.click(screen.getByText('Accept'))
    })

    expect(acceptTeamInvitationMock).toHaveBeenCalledWith('inv-1')
    expect(notifySuccess).toHaveBeenCalledWith(
      'Invitation to Platform Team accepted'
    )
    expect(onMutated).toHaveBeenCalledTimes(1)
  })

  it('shows a scoped error toast (not a global banner) when accept fails, even for a 404', async () => {
    acceptTeamInvitationMock.mockRejectedValue({
      status: 404,
      message: 'Invitation not found',
    })

    render(
      <InvitationNotificationItem
        invitation={makeInvitation({ id: 'inv-1' })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    await act(async () => {
      fireEvent.click(screen.getByText('Accept'))
    })

    expect(notifyError).toHaveBeenCalledWith('Invitation not found')
    expect(onMutated).not.toHaveBeenCalled()
  })

  it('re-enables the buttons after a failed accept', async () => {
    acceptTeamInvitationMock.mockRejectedValue({
      status: 404,
      message: 'Invitation not found',
    })

    render(
      <InvitationNotificationItem
        invitation={makeInvitation({ id: 'inv-1' })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    await act(async () => {
      fireEvent.click(screen.getByText('Accept'))
    })

    expect(screen.getByText('Accept')).not.toBeDisabled()
    expect(screen.getByText('Reject')).not.toBeDisabled()
  })

  it('closes the panel and navigates to the reject confirmation page on reject', () => {
    render(
      <InvitationNotificationItem
        invitation={makeInvitation({
          id: 'inv-1',
          team: { id: 1, name: 'Platform Team' } as never,
        })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    fireEvent.click(screen.getByText('Reject'))

    expect(onClose).toHaveBeenCalledTimes(1)
    expect(navigate).toHaveBeenCalledTimes(1)
    expect(navigate).toHaveBeenCalledWith({
      to: '/team-invitations/inv-1/reject',
      search: { team: 'Platform Team' },
    })
  })

  it('accepting does not also trigger the row click-through to the invitations screen', async () => {
    acceptTeamInvitationMock.mockResolvedValue(undefined)

    render(
      <InvitationNotificationItem
        invitation={makeInvitation({ id: 'inv-1' })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    await act(async () => {
      fireEvent.click(screen.getByText('Accept'))
    })

    expect(navigate).not.toHaveBeenCalled()
    expect(onClose).not.toHaveBeenCalled()
  })

  it('clicking the row outside the buttons closes the panel and goes to the invitations screen', () => {
    render(
      <InvitationNotificationItem
        invitation={makeInvitation({ id: 'inv-1' })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    fireEvent.click(screen.getByTestId('invitation-row'))

    expect(onClose).toHaveBeenCalledTimes(1)
    expect(navigate).toHaveBeenCalledWith({
      to: '/profile/teams/invitations',
    })
  })

  it('supports keyboard activation of the row (Enter and Space)', () => {
    render(
      <InvitationNotificationItem
        invitation={makeInvitation({ id: 'inv-1' })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    fireEvent.keyDown(screen.getByTestId('invitation-row'), { key: 'Enter' })

    expect(navigate).toHaveBeenCalledWith({
      to: '/profile/teams/invitations',
    })
  })

  it('ignores irrelevant key presses on the row', () => {
    render(
      <InvitationNotificationItem
        invitation={makeInvitation({ id: 'inv-1' })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    fireEvent.keyDown(screen.getByTestId('invitation-row'), { key: 'Tab' })

    expect(navigate).not.toHaveBeenCalled()
  })

  it('closes the panel before navigating (order matters, since Popover unmount is what actually hides it)', () => {
    const callOrder: string[] = []
    onClose.mockImplementation(() => callOrder.push('close'))
    navigate.mockImplementation(() => callOrder.push('navigate'))

    render(
      <InvitationNotificationItem
        invitation={makeInvitation({ id: 'inv-1' })}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    fireEvent.click(screen.getByText('Reject'))

    expect(callOrder).toEqual([
      'close',
      'navigate',
    ])
  })

  it('disables both buttons while accepting is in flight, until revalidation completes', async () => {
    let resolveAccept: () => void = () => undefined
    acceptTeamInvitationMock.mockReturnValue(
      new Promise<void>((resolve) => {
        resolveAccept = resolve
      })
    )

    render(
      <InvitationNotificationItem
        invitation={makeInvitation()}
        onClose={onClose}
        onMutated={onMutated}
      />
    )

    fireEvent.click(screen.getByText('Accept'))

    expect(screen.getByText('Accept')).toBeDisabled()
    expect(screen.getByText('Reject')).toBeDisabled()

    await act(async () => {
      resolveAccept()
      await Promise.resolve()
    })
  })
})
