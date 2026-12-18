import { render, screen } from 'tests-utils/custom-render'

import { InvitationAcceptForm } from './index'

const mockAcceptInvitation = jest.fn()

jest.mock('src/services/hooks/team', () => ({
  useTeam: () => ({
    acceptInvitation: mockAcceptInvitation,
    isSendingInvitation: false,
  }),
}))

jest.mock('src/services/hooks/userTeamInvitations/userTeamInvitation', () => ({
  useTeamInvitation: () => ({ accept: jest.fn(), isMutating: false }),
}))

describe('InvitationAcceptForm', () => {
  afterEach(() => {
    mockAcceptInvitation.mockReset()
    window.history.replaceState({}, '', '/')
  })

  it('uses a neutral title when team and project params are missing', () => {
    window.history.replaceState({}, '', '/?token=abc')

    render(<InvitationAcceptForm invitationId="1" />)

    expect(screen.getByText('Join the team')).toBeInTheDocument()
    expect(
      screen.getByText("You've been invited to join a team on Devopness.")
    ).toBeInTheDocument()
    expect(screen.queryByText(/project\s+as a member/)).not.toBeInTheDocument()
  })

  it('replaces the form with an invalid-invitation state on accept error', async () => {
    window.history.replaceState({}, '', '/?token=abc&team=Ops&project=Web')
    mockAcceptInvitation.mockImplementation(
      (_id, _token, _onSuccess, onError) => onError(new Error('expired'))
    )

    const { user } = render(<InvitationAcceptForm invitationId="1" />)
    await user.click(screen.getByRole('button', { name: /confirm/i }))

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'This invitation is no longer valid',
      })
    ).toBeInTheDocument()
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Go home')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: /confirm/i })
    ).not.toBeInTheDocument()
  })
})
