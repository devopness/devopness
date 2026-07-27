import { render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'

import { BillingAndPlansSummary } from './BillingSummary'

const mockedUseUserBilling = jest.requireMock(
  'src/services/hooks/user/userBilling'
).useUserBilling as jest.Mock
const mockedUseUserUrls = jest.requireMock('src/services/hooks/user/userUrls')
  .useUserUrls as jest.Mock

// Mock styles to avoid test crash
jest.mock('src/helpers/theme', () => ({
  getColor: jest.fn((color: string) => `var(--${color.replace('.', '-')})`),
  getFont: jest.fn((font: string) => font),
}))

// Mock useUserBilling to provide control over subscription data
jest.mock('src/services/hooks/user/userBilling', () => ({
  useUserBilling: jest.fn(() => ({
    isLoading: false,
    data: {
      active_subscription: {
        plan_name: 'Pro',
        current_balance: {
          credits: {
            limit: 1000,
            remaining: 400,
          },
          billing_period_started_at: '2026-07-08T00:00:00Z',
          billing_period_ends_at: '2026-12-31T23:59:59Z',
        },
      },
    },
  })),
}))

jest.mock('src/services/hooks/user/userUrls', () => ({
  useUserUrls: jest.fn(() => ({
    isLoading: false,
    data: {
      billing_management_url: 'https://example.com/billing',
    },
  })),
}))

// Mock useUserEnvironments
jest.mock('src/services/hooks/user/userEnvironments', () => ({
  useUserEnvironments: jest.fn(() => ({
    isLoading: false,
    data: [
      {
        id: 1,
        name: 'Production',
        used_credits: 300,
        project: { name: 'App' },
      },
      { id: 2, name: 'Staging', used_credits: 200, project: { name: 'App' } },
      { id: 3, name: 'Dev', used_credits: 100, project: { name: 'App' } },
    ],
    pageCount: 1,
  })),
}))

// Mock components that we don't need to test deeply here
jest.mock('src/components/ResourceSummaryTable', () => ({
  ResourceSummaryTable: () => <div data-testid="resource-summary-table" />,
}))

// Mock for NavigationLink that simply renders as a standard <a> tag,
// resolving the useRouter error because the component requires
// a TanStack Router context.
jest.mock('src/components/NavigationLink', () => ({
  __esModule: true,
  default: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children || to}</a>
  ),
}))

jest.mock('src/app/_components/Text', () => ({
  __esModule: true,
  default: ({ title }: { title: string }) => <div>{title}</div>,
}))

// Mock Date formatting to be predictable
jest.mock('src/utils/timeFormatters', () => ({
  formatDateTime: jest.fn((value: string) => {
    if (value.startsWith('2026-07-08')) return 'Jul 8, 2026'
    if (value.startsWith('2026-08-08')) return 'Aug 8, 2026'
    if (value.startsWith('2026-12-31')) return 'Dec 31, 2026'
    return value
  }),
}))

describe('BillingAndPlansSummary', () => {
  beforeAll(() => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date('2026-06-19T00:00:00Z'))
  })

  afterAll(() => {
    jest.useRealTimers()
  })

  const renderComponent = () =>
    render(
      <ThemeProvider theme={{}}>
        <BillingAndPlansSummary />
      </ThemeProvider>
    )

  it('renders without crashing and displays the Subscription Activity section', () => {
    renderComponent()
    expect(
      screen.getByRole('button', { name: 'UPGRADE PLAN' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'MANAGE BILLING' })
    ).toBeInTheDocument()
  })

  it('displays subscription information as read-only text without placeholders', () => {
    renderComponent()

    expect(screen.getByText('Pro')).toBeInTheDocument()
    expect(screen.getByText('credits remaining')).toBeInTheDocument()
    expect(screen.getByText('400')).toBeInTheDocument()
    expect(
      screen.getByText('Resets on Dec 31, 2026 (in 195 days)')
    ).toBeInTheDocument()
    expect(
      screen.getByText('600 / 1,000 (60%) of credits used')
    ).toBeInTheDocument()
    expect(screen.getByText('Used')).toBeInTheDocument()
    expect(screen.getByText('Remaining')).toBeInTheDocument()

    // Test that the form placeholder "Select..." is not in the document
    expect(screen.queryByPlaceholderText('Select...')).not.toBeInTheDocument()
  })

  it('renders the compact usage summary with correct segment and legend', () => {
    renderComponent()

    expect(screen.getByText('Usage by environment')).toBeInTheDocument()
    expect(
      screen.getByText('Resets on Dec 31, 2026 (in 195 days)')
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'UPGRADE PLAN' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'MANAGE BILLING' })
    ).toBeInTheDocument()

    expect(screen.getByTestId('usage-segment-remaining')).toHaveStyle(
      'width: 40%'
    )
    expect(screen.getByTestId('usage-segment-remaining')).toHaveStyle(
      'background-color: #3b82f6'
    )

    expect(screen.getByText('Remaining')).toBeInTheDocument()
    expect(screen.getByText('Used')).toBeInTheDocument()
  })

  it('shows a low-credit warning and upgrade CTA when credits are nearly exhausted', () => {
    mockedUseUserBilling.mockImplementationOnce(() => ({
      isLoading: false,
      data: {
        active_subscription: {
          plan_name: 'Pro',
          current_balance: {
            credits: {
              limit: 1000,
              remaining: 150,
            },
            billing_period_started_at: '2026-07-08T00:00:00Z',
            billing_period_ends_at: '2026-12-31T23:59:59Z',
          },
        },
      },
    }))
    mockedUseUserBilling.mockImplementationOnce(() => ({
      isLoading: false,
      data: {
        active_subscription: {
          plan_name: 'Pro',
          current_balance: {
            credits: {
              limit: 1000,
              remaining: 150,
            },
            billing_period_started_at: '2026-07-08T00:00:00Z',
            billing_period_ends_at: '2026-12-31T23:59:59Z',
          },
        },
      },
    }))

    renderComponent()

    expect(
      screen.getByText('You are running low on credits')
    ).toBeInTheDocument()
    expect(
      screen.queryAllByRole('button', { name: 'UPGRADE PLAN' })
    ).toHaveLength(1)
  })

  it('shows the critical tone/copy once usage crosses 95% — the same threshold the notification bell uses — even though credits are not literally zero yet', () => {
    mockedUseUserBilling.mockImplementationOnce(() => ({
      isLoading: false,
      data: {
        active_subscription: {
          plan_name: 'Pro',
          current_balance: {
            credits: {
              limit: 1000,
              remaining: 30,
            },
            billing_period_started_at: '2026-07-08T00:00:00Z',
            billing_period_ends_at: '2026-12-31T23:59:59Z',
          },
        },
      },
    }))
    mockedUseUserBilling.mockImplementationOnce(() => ({
      isLoading: false,
      data: {
        active_subscription: {
          plan_name: 'Pro',
          current_balance: {
            credits: {
              limit: 1000,
              remaining: 30,
            },
            billing_period_started_at: '2026-07-08T00:00:00Z',
            billing_period_ends_at: '2026-12-31T23:59:59Z',
          },
        },
      },
    }))

    renderComponent()

    expect(screen.getByText('Your credits are almost gone')).toBeInTheDocument()
    expect(
      screen.queryByText('You are running low on credits')
    ).not.toBeInTheDocument()
    expect(screen.queryByText("You're out of credits")).not.toBeInTheDocument()
  })

  it('shows out-of-credits message when remaining is zero', () => {
    mockedUseUserBilling.mockImplementationOnce(() => ({
      isLoading: false,
      data: {
        active_subscription: {
          plan_name: 'Free',
          current_balance: {
            credits: { limit: 50, remaining: 0 },
            billing_period_started_at: '2026-07-08T00:00:00Z',
            billing_period_ends_at: '2026-12-31T23:59:59Z',
          },
        },
      },
    }))
    mockedUseUserBilling.mockImplementationOnce(() => ({
      isLoading: false,
      data: {
        active_subscription: {
          plan_name: 'Free',
          current_balance: {
            credits: { limit: 50, remaining: 0 },
            billing_period_started_at: '2026-07-08T00:00:00Z',
            billing_period_ends_at: '2026-12-31T23:59:59Z',
          },
        },
      },
    }))

    renderComponent()

    expect(screen.getByText("You're out of credits")).toBeInTheDocument()
    expect(
      screen.getByText(
        'Upgrade now to restore usage and keep your actions running.'
      )
    ).toBeInTheDocument()
    expect(
      screen.queryByText('You are running low on credits')
    ).not.toBeInTheDocument()
  })

  it('disables subscription management when billing portal url is unavailable', () => {
    mockedUseUserUrls.mockImplementationOnce(() => ({
      isLoading: false,
      data: {
        billing_management_url: undefined,
      },
    }))
    mockedUseUserUrls.mockImplementationOnce(() => ({
      isLoading: false,
      data: {
        billing_management_url: undefined,
      },
    }))

    renderComponent()

    expect(
      screen.getByRole('button', { name: 'MANAGE BILLING' })
    ).toBeDisabled()
    expect(
      screen.getByLabelText('Use the upgrade button to select a paid plan.')
    ).toBeInTheDocument()
  })
})
