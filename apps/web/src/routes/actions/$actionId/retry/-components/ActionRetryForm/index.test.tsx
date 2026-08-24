import '@testing-library/jest-dom'

import { useNavigate } from '@tanstack/react-router'
import { useNotifications } from 'src/hooks/notification'
import { useAction } from 'src/services/hooks/action'
import { fireEvent, render, screen, waitFor } from 'tests-utils/custom-render'

import { ActionRetryForm } from '.'

jest.mock('@tanstack/react-router', () => ({
  useNavigate: jest.fn(),
  useParams: jest.fn(),
  Link: ({ children, to, ...props }: any) => (
    <a
      href={to}
      {...props}
    >
      {children}
    </a>
  ),
}))

jest.mock('src/services/hooks/action')
jest.mock('src/hooks/notification')

const mockAction = {
  id: 123,
  type: 'deploy',
  type_human_readable: 'Deploy',
  status: 'failed',
  status_human_readable: 'Failed',
  status_reason_human_readable: 'Task timed out',
  project: { id: 3, name: 'Project 3' },
  environment: { id: 3, name: 'Environment 3' },
  resource: {
    id: 456,
    type: 'server',
    type_human_readable: 'Server',
  },
  triggered_by_user: { name: 'John Doe' },
  created_at: '2026-04-01T00:00:00Z',
  retry_of: 100,
  targets: [
    {
      resource_type: 'server',
      resource_data: { id: 456, hostname: 'web-server-01' },
    },
    {
      resource_type: 'credential',
      resource_data: { id: 873, name: 'jfoliveira' },
    },
  ],
}

describe('ActionRetryForm', () => {
  const retryActionMock = jest.fn()
  const triggerNotificationMock = jest.fn()
  const notifyResponseErrorsMock = jest.fn()
  const navigateMock = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    ;(useAction as jest.Mock).mockReturnValue({
      data: mockAction,
      isLoading: false,
      retryAction: retryActionMock,
    })
    ;(useNotifications as jest.Mock).mockReturnValue({
      triggerNotification: triggerNotificationMock,
      notifyResponseErrors: notifyResponseErrorsMock,
    })
    ;(useNavigate as jest.Mock).mockReturnValue(navigateMock)
  })

  it('renders correctly', () => {
    render(<ActionRetryForm actionId={123} />)
    expect(screen.getByText('Retry "Deploy Server"')).toBeInTheDocument()
    expect(
      screen.getByText((content) => content.includes('Retry the action'))
    ).toBeInTheDocument()

    const actionIdLink = screen.getByText('#123')
    expect(actionIdLink).toBeInTheDocument()
    expect(actionIdLink.closest('a')).toHaveAttribute('href', '/actions/123')

    expect(screen.getByText(/Failed/)).toBeInTheDocument()
    expect(screen.getByText(/in:/)).toBeInTheDocument()

    expect(
      screen.getByText(/The new action will use the same settings/)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Are you sure you want to proceed\?/)
    ).toBeInTheDocument()

    const serverLink = screen.getByText('web-server-01')
    expect(serverLink).toBeInTheDocument()
    expect(screen.getByText('Server:')).toBeInTheDocument()
    expect(serverLink.closest('a')).toHaveAttribute(
      'href',
      '/projects/3/environments/3/servers/456'
    )

    const credentialLink = screen.getByText('jfoliveira')
    expect(credentialLink).toBeInTheDocument()
    expect(screen.getByText('Credential:')).toBeInTheDocument()
    expect(credentialLink.closest('a')).toHaveAttribute(
      'href',
      '/projects/3/environments/3/credentials/873'
    )
  })

  it('shows empty state for targets when no targets are present', () => {
    ;(useAction as jest.Mock).mockReturnValue({
      data: { ...mockAction, targets: [] },
      isLoading: false,
    })

    render(<ActionRetryForm actionId={123} />)
    expect(screen.getByText(/in: —/)).toBeInTheDocument()
    expect(screen.queryByText('web-server-01')).not.toBeInTheDocument()
  })

  it('calls retryAction on confirm', async () => {
    render(<ActionRetryForm actionId={123} />)
    fireEvent.click(screen.getByText('Retry Action'))

    await waitFor(() => {
      expect(retryActionMock).toHaveBeenCalledWith(
        { id: 123 },
        expect.any(Function),
        expect.any(Function)
      )
    })
  })

  it('displays error alert when retry fails', async () => {
    const errorMessage =
      'Cannot retry a child action. Only actions without a parent action can be retried.'
    retryActionMock.mockImplementation((_, __, callbackError) => {
      callbackError({ message: errorMessage })
    })

    render(<ActionRetryForm actionId={123} />)
    fireEvent.click(screen.getByText('Retry Action'))

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument()
    })
  })

  it('navigates back on cancel', () => {
    render(<ActionRetryForm actionId={123} />)
    fireEvent.click(screen.getByText('Cancel'))
    expect(navigateMock).toHaveBeenCalledWith({ to: '/actions/123' })
  })

  it('disables Retry Action button when status is pending', () => {
    ;(useAction as jest.Mock).mockReturnValue({
      data: { ...mockAction, status: 'pending' },
      isLoading: false,
    })

    render(<ActionRetryForm actionId={123} />)
    expect(screen.getByRole('button', { name: /Retry Action/i })).toBeDisabled()
  })
})
