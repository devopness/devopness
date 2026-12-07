import WarningAmberRounded from '@mui/icons-material/WarningAmberRounded'
import { useNavigate } from '@tanstack/react-router'
import {
  creditWarningMessage,
  creditWarningSeverityToColor,
  formatDaysUntilReset,
} from 'src/constants/billing'
import type { CreditWarningSeverity } from 'src/constants/billing'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import type { CreditWarning } from 'src/hooks/useNotificationFeed'
import { formatDateTime } from 'src/utils/timeFormatters'

import {
  ItemChevron,
  ItemContent,
  ItemContext,
  ItemMetaRight,
  ItemRight,
  ItemRow,
  ItemStatus,
  ItemTitle,
  ItemTitleOp,
} from './styled'

const STATUS_ICON_SIZE = 11

interface CreditWarningIconProps {
  severity: CreditWarningSeverity
  size: number
  color: string
}

/**
 * The single place that decides which glyph represents each severity —
 * shared by the panel item's status icon and the bell badge's icon, so the
 * same alert can't render two different icons depending on where it's seen.
 */
function CreditWarningIcon({ severity, size, color }: CreditWarningIconProps) {
  // The devopness icon set's thin 'warning' glyph read muddy in amber.800 at
  // this size — swapped for the rounded triangle that's the standard
  // warning glyph elsewhere (Material), which carries more visual weight at
  // the same size. Critical keeps the existing 'error' icon; it wasn't the
  // one flagged.
  return severity === 'warning' ? (
    <WarningAmberRounded
      data-testid="credit-warning-icon"
      style={{ fontSize: size }}
      htmlColor={color}
    />
  ) : (
    iconLoader('error', size, color)
  )
}

interface CreditWarningNotificationItemProps {
  creditWarning: CreditWarning
  onClose: () => void
}

/**
 * Renders the proactive credit-usage alert (80%/95% of the subscription's
 * credit limit) in the notifications panel. Read-only — no inline action,
 * just a click-through to the billing page.
 */
function CreditWarningNotificationItem({
  creditWarning,
  onClose,
}: CreditWarningNotificationItemProps) {
  const navigate = useNavigate()
  const { severity, credits, billingPeriodEndsAt } = creditWarning
  const statusColor = getColor(creditWarningSeverityToColor[severity])
  // Same template BillingSummary uses for this same fact ("Resets on {date}
  // (in N days)") — plain text, not a hover-only tooltip, since it's the
  // single most decision-relevant fact in this alert ("how much runway is
  // left").
  const resetLabel = billingPeriodEndsAt
    ? `Resets on ${formatDateTime(billingPeriodEndsAt, 'MMM D, YYYY')} (${formatDaysUntilReset(billingPeriodEndsAt)})`
    : undefined

  const handleRowClick = () => {
    onClose()
    navigate({ to: '/profile/billing' })
  }

  return (
    <ItemRow
      as="div"
      role="button"
      tabIndex={0}
      data-testid="credit-warning-row"
      $statusColor={statusColor}
      onClick={handleRowClick}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        handleRowClick()
      }}
    >
      <ItemContent>
        <ItemTitle>
          <ItemTitleOp>{creditWarningMessage(credits)}</ItemTitleOp>
        </ItemTitle>
        {resetLabel && <ItemContext>{resetLabel}</ItemContext>}
      </ItemContent>
      <ItemRight>
        <ItemStatus $color={statusColor}>
          <CreditWarningIcon
            severity={severity}
            size={STATUS_ICON_SIZE}
            color={statusColor}
          />
          {severity === 'critical' ? 'Critical' : 'Warning'}
        </ItemStatus>
        <ItemMetaRight>Now</ItemMetaRight>
      </ItemRight>
      <ItemChevron>
        {iconLoader('arrowRight', 12, getColor('slate.450'))}
      </ItemChevron>
    </ItemRow>
  )
}

export { CreditWarningIcon, CreditWarningNotificationItem }
