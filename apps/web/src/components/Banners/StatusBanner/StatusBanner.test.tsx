import { render, screen } from 'tests-utils/custom-render'

import { StatusBanner } from './StatusBanner'

const baseProps = {
  icon: 'key',
  title: 'Authorize Cursor',
  primaryAction: { label: 'Confirm', onClick: jest.fn() },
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
    expect(screen.getByRole('status')).toBeInTheDocument()

    rerender(
      <StatusBanner
        {...baseProps}
        tone="error"
      />
    )
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('renders the details rows', () => {
    render(
      <StatusBanner
        {...baseProps}
        tone="info"
        details={[
          ['Name', 'Cursor'],
          ['Returns to', '127.0.0.1:54321'],
          ['Access', 'Full account: provisioning, deploying, CI/CD'],
        ]}
      />
    )

    const rows = screen.getByText('Name').closest('dl') as HTMLElement
    expect(rows).toHaveTextContent('NameCursor')
    expect(rows).toHaveTextContent('Returns to127.0.0.1:54321')
    expect(rows).toHaveTextContent(
      'AccessFull account: provisioning, deploying, CI/CD'
    )
  })

  it('renders the secondary action before the primary action', () => {
    render(
      <StatusBanner
        {...baseProps}
        tone="info"
        secondaryAction={{ label: 'Cancel', onClick: jest.fn() }}
      />
    )

    const labels = screen
      .getAllByRole('button')
      .map((button) => button.textContent)
    expect(labels).toEqual(['Cancel', 'Confirm'])
  })

  it('uses a 1px border on the outlined secondary action', () => {
    render(
      <StatusBanner
        {...baseProps}
        tone="info"
        secondaryAction={{ label: 'Cancel', onClick: jest.fn() }}
      />
    )

    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveStyle({
      borderWidth: '1px',
    })
    expect(screen.getByRole('button', { name: 'Confirm' })).toHaveStyle({
      borderWidth: '2px',
    })
  })

  it('ignores clicks on the primary action while it is loading', async () => {
    const onClick = jest.fn()
    const { user } = render(
      <StatusBanner
        {...baseProps}
        tone="info"
        primaryAction={{ label: 'Confirm', onClick, loading: true }}
      />
    )

    await user.click(screen.getByRole('button', { name: /confirm/i }))

    expect(onClick).not.toHaveBeenCalled()
  })

  it('exposes collapsible technical details', () => {
    render(
      <StatusBanner
        {...baseProps}
        tone="error"
        technicalDetails={{
          errorMessage: 'Test failure',
          timestamp: new Date('2024-01-15T12:00:00Z'),
        }}
      />
    )

    expect(screen.getByText('Technical details')).toBeInTheDocument()
    expect(screen.getByText('Test failure')).toBeInTheDocument()
  })

  it('renders href-based primary actions as same-tab links', () => {
    render(
      <StatusBanner
        icon="info"
        tone="info"
        title="Page not found"
        primaryAction={{ label: 'Go home', href: '/' }}
      />
    )

    const link = screen.getByText('Go home')
    expect(link.getAttribute('href') ?? link.getAttribute('to')).toBe('/')
    expect(link).toHaveAttribute('target', '_self')
  })
})
