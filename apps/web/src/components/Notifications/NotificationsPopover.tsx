import { useEffect, useRef, useState } from 'react'
import { Tooltip } from '@devopness/ui-react'
import NotificationsIcon from '@mui/icons-material/Notifications'
import { Popover } from '@mui/material'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useNotificationFeed } from 'src/hooks/useNotificationFeed'

import { NotificationsPopoverContent } from './NotificationsPopoverContent'
import {
  BadgeDot,
  BadgeSpinner,
  BellButtonWrapper,
  PanelContainer,
} from './styled'

function NotificationsPopover() {
  const anchorRef = useRef<HTMLButtonElement>(null)
  const [
    open,
    setOpen,
  ] = useState(false)
  const { failures, inProgress } = useNotificationFeed()

  const hasFailures = failures.length > 0
  const hasInProgress = inProgress.length > 0

  const [
    lastFailureCount,
    setLastFailureCount,
  ] = useState(failures.length)
  useEffect(() => {
    if (hasFailures) setLastFailureCount(failures.length)
  }, [
    hasFailures,
    failures.length,
  ])

  const tooltip =
    hasFailures && hasInProgress
      ? `${failures.length} failed · ${inProgress.length} in progress`
      : hasFailures
        ? `${failures.length} failed action${failures.length !== 1 ? 's' : ''}`
        : hasInProgress
          ? `${inProgress.length} action${inProgress.length !== 1 ? 's' : ''} in progress`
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
          {(hasFailures || hasInProgress) && (
            <>
              <BadgeDot
                $visible={hasFailures}
                data-testid="badge-dot"
              >
                {lastFailureCount > 99 ? '99+' : lastFailureCount}
              </BadgeDot>
              <BadgeSpinner
                $visible={!hasFailures && hasInProgress}
                data-testid="badge-spinner"
              >
                {hasInProgress &&
                  iconLoader('loading', 10, getColor('blue.600'))}
              </BadgeSpinner>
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
