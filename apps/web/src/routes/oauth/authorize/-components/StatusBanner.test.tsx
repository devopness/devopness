import { render, screen } from 'tests-utils/custom-render'

import { StatusBanner } from './StatusBanner'

const baseProps = {
  icon: 'key',
  title: 'Allow Cursor to access your Devopness account?',
  description: 'Approving gives Cursor full access.',
  primaryAction: { label: 'Approve', onClick: jest.fn() },
} as const

describe('StatusBanner', () => {
  it('moves focus to the title on mount', () => {
    render(
      <StatusBanner
        {...baseProps}
        tone="info"
      />
    )

    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
  })

  it('announces only the error tone as an alert', () => {
    const { rerender } = render(
      <StatusBanner
        {...baseProps}
        tone="info"
      />
    )
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()

    rerender(
      <StatusBanner
        {...baseProps}
        tone="error"
      />
    )
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('renders facts and the optional secondary action', () => {
    render(
      <StatusBanner
        {...baseProps}
        tone="info"
        facts={[['Returns you to', '127.0.0.1:54321']]}
        secondaryAction={{ label: 'Deny', onClick: jest.fn() }}
      />
    )

    expect(screen.getByText('127.0.0.1:54321')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Approve' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Deny' })).toBeInTheDocument()
  })

  it('ignores clicks on the primary action while it is loading', async () => {
    const onClick = jest.fn()
    const { user } = render(
      <StatusBanner
        {...baseProps}
        tone="info"
        primaryAction={{ label: 'Approve', onClick, loading: true }}
      />
    )

    await user.click(screen.getByRole('button', { name: /approve/i }))

    expect(onClick).not.toHaveBeenCalled()
  })
})
