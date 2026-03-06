import { render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'

import { BillingAndPlansSummary } from './BillingSummary'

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
          billing_period_ends_at: '2026-12-31T23:59:59Z',
        },
      },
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
  formatDateTime: jest.fn(() => 'Dec 31, 2026, 11:59:59 PM'),
}))

describe('BillingAndPlansSummary', () => {
  const renderComponent = () =>
    render(
      <ThemeProvider theme={{}}>
        <BillingAndPlansSummary />
      </ThemeProvider>
    )

  it('renders without crashing and displays the Subscription Activity section', () => {
    renderComponent()
    expect(screen.getByText('Subscription Activity')).toBeInTheDocument()
  })

  it('displays subscription information as read-only text without placeholders', () => {
    renderComponent()

    // Assert labels inside DetailsContent exist
    expect(screen.getByText('Your plan name')).toBeInTheDocument()
    expect(screen.getByText('Plan credit limit')).toBeInTheDocument()
    expect(screen.getByText('Your remaining credits')).toBeInTheDocument()
    expect(screen.getByText('Expiration date')).toBeInTheDocument()

    // Assert values exist as text
    expect(screen.getByText('Pro')).toBeInTheDocument()
    expect(screen.getByText('1000')).toBeInTheDocument()
    expect(screen.getByText('400')).toBeInTheDocument()
    expect(screen.getByText('Dec 31, 2026, 11:59:59 PM')).toBeInTheDocument()

    // Test that the form placeholder "Select..." is not in the document
    expect(screen.queryByPlaceholderText('Select...')).not.toBeInTheDocument()
  })

  it('assigns correct colors to the remaining credits based on the value', () => {
    renderComponent()

    // The value 400 out of 1000 is 40%, which is greater than the 20% threshold.
    // It should have the green colors.
    const creditsElement = screen.getByText('400')
    expect(creditsElement).toHaveStyle('color: var(--green-600)')
    expect(creditsElement).toHaveStyle('background-color: var(--green-150)')
  })

  it('renders simplified usage visualization with correct segments, colors and legend', () => {
    renderComponent()

    // Title
    expect(screen.getByText('Credit usage')).toBeInTheDocument()

    // Segments assertions (via data-testid)
    expect(screen.getByTestId('usage-segment-used')).toHaveStyle('width: 60%')
    expect(screen.getByTestId('usage-segment-used')).toHaveStyle(
      'background-color: #3b82f6'
    )

    // Legend assertions
    expect(screen.getByText('Used credits')).toBeInTheDocument()
    expect(screen.getByText('600 credits')).toBeInTheDocument()

    // "Remaining" labels and segments should NOT be in the visualization anymore
    expect(
      screen.queryByTestId('usage-segment-remaining')
    ).not.toBeInTheDocument()
    expect(screen.queryByText('Remaining')).not.toBeInTheDocument()
  })
})
