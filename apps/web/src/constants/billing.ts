import type { SdkModels } from '@devopness/sdk-js'
import type { Color } from '@devopness/ui-react'
import moment from 'moment'

type CreditWarningSeverity = 'warning' | 'critical'

/**
 * Remaining-credit percentage at which BillingSummary's own "running low"
 * callout fires — the single source of truth for "low credits" app-wide.
 * The bell's warning threshold below is derived from this one, so the two
 * can never drift apart.
 */
const CREDITS_LOW_THRESHOLD_PERCENTAGE = 20
const CREDIT_USAGE_WARNING_PERCENTAGE = 100 - CREDITS_LOW_THRESHOLD_PERCENTAGE
const CREDIT_USAGE_CRITICAL_PERCENTAGE = 95

/**
 * Rounded percentage of the subscription's credit limit already used, or 0
 * when there's no limit or the remaining balance isn't known — an unknown
 * balance must never be treated as "fully used". Mirrors BillingSummary's
 * own `limit - remaining` derivation (not the `used` field) for consistency.
 * Rounded once here so severity decisions and displayed percentages can
 * never disagree with each other.
 */
function getCreditUsagePercentage(credits: SdkModels.Credits | undefined) {
  if (!credits?.limit || credits.remaining === undefined) return 0

  return Math.round(((credits.limit - credits.remaining) / credits.limit) * 100)
}

/**
 * Relative day count to a billing-period boundary, e.g. "in 9 days" / "today"
 * / "3 days ago". Uses moment's local-timezone day boundaries — the same
 * basis `formatDateTime` (in src/utils/timeFormatters) renders its calendar
 * date in — so the two can never disagree about which day "today" is.
 */
function formatDaysUntilReset(targetDateTime: string) {
  const differenceInDays = moment(targetDateTime)
    .startOf('day')
    .diff(moment().startOf('day'), 'days')

  if (differenceInDays === 0) return 'today'
  if (differenceInDays > 0) return `in ${differenceInDays} days`
  return `${Math.abs(differenceInDays)} days ago`
}

/** The one sentence describing a credit-usage alert, shared by the bell's tooltip and its panel item so the two can't say different things. */
function creditWarningMessage(credits: SdkModels.Credits | undefined) {
  return `You've used ${getCreditUsagePercentage(credits)}% of your credits`
}

const creditWarningSeverityToColor = {
  warning: 'amber.800',
  // Matches the app's established "critical" tone elsewhere in billing
  // (BillingSummary's UsageCalloutTitle), not the bell's unrelated
  // 'failure' badge shade.
  critical: 'red.700',
} as const satisfies Record<CreditWarningSeverity, Color>

export {
  CREDIT_USAGE_CRITICAL_PERCENTAGE,
  CREDIT_USAGE_WARNING_PERCENTAGE,
  CREDITS_LOW_THRESHOLD_PERCENTAGE,
  creditWarningMessage,
  creditWarningSeverityToColor,
  formatDaysUntilReset,
  getCreditUsagePercentage,
}
export type { CreditWarningSeverity }
