import { render, screen } from 'tests-utils/custom-render'

import { InvitationAcceptForm } from './index'

const mockAccept = jest.fn()

jest.mock('src/services/devopness/api', () => ({
  __esModule: true,
  default: {
    teamInvitations: {
      acceptTeamInvitation: (...args: unknown[]) => mockAccept(...args),
    },
  },
}))

describe('InvitationAcceptForm with the real hooks', () => {
  afterEach(() => {
    mockAccept.mockReset()
    window.history.replaceState({}, '', '/')
  })

  it.each([
    ['public link', '/?token=abc&team=Ops&project=Web'],
    ['signed-in user', '/?team=Ops&project=Web'],
  ])('shows the invitation message on a 404 (%s)', async (_name, url) => {
    window.history.replaceState({}, '', url)
    const notFound = jest.fn()
    document.addEventListener('@devopness-404-API-Error', notFound)
    mockAccept.mockRejectedValue({ status: 404, message: 'Not found' })

    const { user } = render(<InvitationAcceptForm invitationId="1" />)
    await user.click(screen.getByRole('button', { name: /confirm/i }))

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'This invitation is no longer valid',
      })
    ).toBeInTheDocument()
    expect(notFound).not.toHaveBeenCalled()
    document.removeEventListener('@devopness-404-API-Error', notFound)
  })
})
