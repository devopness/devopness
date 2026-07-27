import { useEffect, useRef, useState } from 'react'
import { Tooltip } from '@devopness/ui-react'
import NotificationsIcon from '@mui/icons-material/Notifications'
import { Popover } from '@mui/material'
import { creditWarningMessage } from 'src/constants/billing'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import type { NotificationKind } from 'src/hooks/useNotificationFeed'
import {
  NOTIFICATION_KIND_ORDER,
  useNotificationFeed,
} from 'src/hooks/useNotificationFeed'

import { CreditWarningIcon } from './CreditWarningNotificationItem'
import { NotificationsPopoverContent } from './NotificationsPopoverContent'
import {
  BadgeDot,
  BadgeSpinner,
  BellButtonWrapper,
  PanelContainer,
} from './styled'

/**
 * Keeps returning the last `count` seen while `visible` was true, instead of
 * updating live — so a badge fading out doesn't flip its number away right
 * as it disappears.
 */
function useFrozenCountWhileVisible(count: number, visible: boolean) {
  const [
    frozen,
    setFrozen,
  ] = useState(count)
  useEffect(() => {
    if (visible) setFrozen(count)
  }, [
    visible,
    count,
  ])
  return frozen
}

function NotificationsPopover() {
  const anchorRef = useRef<HTMLButtonElement>(null)
  const [
    open,
    setOpen,
  ] = useState(false)
  const { failures, inProgress, invitations, creditWarning } =
    useNotificationFeed()

  const hasFailures = failures.length > 0
  const hasInProgress = inProgress.length > 0
  const hasInvitations = invitations.length > 0
  const hasCreditWarning = creditWarning !== null

  // Which single kind currently "wins" the bell — the same priority order
  // the panel uses to sort its own items, so the two can't disagree.
  const kindActive: Record<NotificationKind, boolean> = {
    failure: hasFailures,
    inProgress: hasInProgress,
    creditWarning: hasCreditWarning,
    invitation: hasInvitations,
  }
  const activeKind =
    NOTIFICATION_KIND_ORDER.find((kind) => kindActive[kind]) ?? null

  const lastFailureCount = useFrozenCountWhileVisible(
    failures.length,
    activeKind === 'failure'
  )
  const lastInvitationCount = useFrozenCountWhileVisible(
    invitations.length,
    activeKind === 'invitation'
  )

  const tooltip =
    hasFailures && hasInProgress
      ? `${failures.length} failed · ${inProgress.length} in progress`
      : hasFailures
        ? `${failures.length} failed action${failures.length !== 1 ? 's' : ''}`
        : hasInProgress
          ? `${inProgress.length} action${inProgress.length !== 1 ? 's' : ''} in progress`
          : hasCreditWarning && creditWarning
            ? creditWarningMessage(creditWarning.creditWarning.credits)
            : hasInvitations
              ? `${invitations.length} team invitation${invitations.length !== 1 ? 's' : ''}`
              : 'Notifications'

  return (
    <>
      <Tooltip title={tooltip}>
        <BellButtonWrapper
          ref={anchorRef}
          onClick={() => setOpen(true)}
          aria-label="Notifications"
          aria-expanded={open}
          aria-haspopup="dialog"
          type="button"
        >
          <NotificationsIcon style={{ fontSize: 20 }} />
          {activeKind !== null && (
            <>
              <BadgeDot
                $visible={activeKind === 'failure'}
                $variant="failure"
                data-testid="badge-dot"
              >
                {lastFailureCount > 99 ? '99+' : lastFailureCount}
              </BadgeDot>
              <BadgeSpinner
                $visible={activeKind === 'inProgress'}
                data-testid="badge-spinner"
              >
                {hasInProgress &&
                  iconLoader('loading', 10, getColor('blue.600'))}
              </BadgeSpinner>
              <BadgeDot
                $visible={activeKind === 'creditWarning'}
                $variant="creditWarning"
                $severity={creditWarning?.creditWarning.severity}
                data-testid="badge-credit-warning"
              >
                {/* icon instead of a count — this alert is always 0-or-1 */}
                <CreditWarningIcon
                  severity={creditWarning?.creditWarning.severity ?? 'warning'}
                  size={11}
                  color="white"
                />
              </BadgeDot>
              <BadgeDot
                $visible={activeKind === 'invitation'}
                $variant="invitation"
                data-testid="badge-invitation"
              >
                {lastInvitationCount > 99 ? '99+' : lastInvitationCount}
              </BadgeDot>
            </>
          )}
        </BellButtonWrapper>
      </Tooltip>

      <Popover
        open={open}
        anchorEl={anchorRef.current}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            component: PanelContainer as React.ElementType,
            style: { marginTop: '10px' },
          },
        }}
      >
        <NotificationsPopoverContent onClose={() => setOpen(false)} />
      </Popover>
    </>
  )
}

export { NotificationsPopover }
