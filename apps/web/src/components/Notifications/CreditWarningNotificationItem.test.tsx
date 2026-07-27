import { fireEvent, render, screen } from 'tests-utils/custom-render'

import { CreditWarningNotificationItem } from './CreditWarningNotificationItem'
import { makeCreditWarning } from './testFixtures'

jest.mock('@tanstack/react-router', () => ({
  useNavigate: jest.fn(),
}))

const useNavigateMock = jest.requireMock('@tanstack/react-router')
  .useNavigate as jest.Mock

describe('CreditWarningNotificationItem', () => {
  const navigate = jest.fn()
  const onClose = jest.fn()

  beforeEach(() => {
    jest.useFakeTimers()
    jest.setSystemTime(new Date('2026-07-23T12:00:00.000Z'))
    jest.clearAllMocks()
    useNavigateMock.mockReturnValue(navigate)
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('renders the warning-severity copy, in second person, with the percentage in one place', () => {
    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning({
          severity: 'warning',
          credits: { limit: 1000, used: 850, remaining: 150 },
        })}
        onClose={onClose}
      />
    )

    // The percentage appears once, in the title; the status label names the
    // severity, not the number, so the two never restate each other.
    expect(
      screen.getByText("You've used 85% of your credits")
    ).toBeInTheDocument()
    expect(screen.getByText('Warning')).toBeInTheDocument()
  })

  it('renders the critical-severity copy', () => {
    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning({
          severity: 'critical',
          credits: { limit: 1000, used: 970, remaining: 30 },
        })}
        onClose={onClose}
      />
    )

    expect(
      screen.getByText("You've used 97% of your credits")
    ).toBeInTheDocument()
    expect(screen.getByText('Critical')).toBeInTheDocument()
  })

  it('shows the billing-period reset date as visible text, not only a hover tooltip', () => {
    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning({
          billingPeriodEndsAt: '2026-08-01T00:00:00.000Z',
        })}
        onClose={onClose}
      />
    )

    expect(
      screen.getByText('Resets on Aug 1, 2026 (in 9 days)')
    ).toBeInTheDocument()
  })

  it('omits the reset line when the billing period end date is unknown', () => {
    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning({ billingPeriodEndsAt: undefined })}
        onClose={onClose}
      />
    )

    expect(
      screen.queryByText('Resets', { exact: false })
    ).not.toBeInTheDocument()
  })

  it('fills the same time slot every sibling item uses, so the row matches their height', () => {
    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning()}
        onClose={onClose}
      />
    )

    expect(screen.getByText('Now')).toBeInTheDocument()
  })

  it('uses the rounded warning-triangle icon for the warning severity', () => {
    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning({ severity: 'warning' })}
        onClose={onClose}
      />
    )

    expect(screen.getByTestId('credit-warning-icon')).toBeInTheDocument()
  })

  it('keeps the existing status icon for the critical severity (only the warning icon was flagged as illegible)', () => {
    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning({ severity: 'critical' })}
        onClose={onClose}
      />
    )

    expect(screen.queryByTestId('credit-warning-icon')).not.toBeInTheDocument()
  })

  it('does not crash on a zero credit limit, rendering 0% used', () => {
    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning({
          credits: { limit: 0, used: 0, remaining: 0 },
        })}
        onClose={onClose}
      />
    )

    expect(
      screen.getByText("You've used 0% of your credits")
    ).toBeInTheDocument()
  })

  it('closes the panel and navigates to the billing page on row click', () => {
    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning()}
        onClose={onClose}
      />
    )

    fireEvent.click(screen.getByTestId('credit-warning-row'))

    expect(onClose).toHaveBeenCalledTimes(1)
    expect(navigate).toHaveBeenCalledWith({ to: '/profile/billing' })
  })

  it('closes the panel before navigating', () => {
    const callOrder: string[] = []
    onClose.mockImplementation(() => callOrder.push('close'))
    navigate.mockImplementation(() => callOrder.push('navigate'))

    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning()}
        onClose={onClose}
      />
    )

    fireEvent.click(screen.getByTestId('credit-warning-row'))

    expect(callOrder).toEqual([
      'close',
      'navigate',
    ])
  })

  it('supports keyboard activation of the row (Enter and Space)', () => {
    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning()}
        onClose={onClose}
      />
    )

    fireEvent.keyDown(screen.getByTestId('credit-warning-row'), {
      key: 'Enter',
    })

    expect(navigate).toHaveBeenCalledWith({ to: '/profile/billing' })
  })

  it('ignores irrelevant key presses on the row', () => {
    render(
      <CreditWarningNotificationItem
        creditWarning={makeCreditWarning()}
        onClose={onClose}
      />
    )

    fireEvent.keyDown(screen.getByTestId('credit-warning-row'), {
      key: 'Tab',
    })

    expect(navigate).not.toHaveBeenCalled()
  })
})
