import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import type { FeedAction } from 'src/hooks/useNotificationFeed'
import {
  isFailedAction,
  useNotificationFeed,
} from 'src/hooks/useNotificationFeed'

import { NotificationItem } from './NotificationItem'
import {
  EmptyState,
  PanelBody,
  PanelCloseButton,
  PanelHeader,
  PanelSection,
  SectionLabel,
} from './styled'

const byFailedFirstThenDateDesc = (a: FeedAction, b: FeedAction) => {
  const priorityDiff = Number(!isFailedAction(a)) - Number(!isFailedAction(b))
  if (priorityDiff !== 0) return priorityDiff

  return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
}

function groupByPeriod(actions: FeedAction[]) {
  const now = Date.now()
  const groups: { label: string; items: FeedAction[] }[] = []

  const today: FeedAction[] = []
  const thisWeek: FeedAction[] = []
  const older: FeedAction[] = []

  for (const a of actions) {
    const diff = now - new Date(a.created_at).getTime()
    const hours = diff / (1000 * 60 * 60)
    if (hours < 24) today.push(a)
    else if (hours < 24 * 7) thisWeek.push(a)
    else older.push(a)
  }

  if (today.length) groups.push({ label: 'Today', items: today })
  if (thisWeek.length) groups.push({ label: 'This Week', items: thisWeek })
  if (older.length) groups.push({ label: 'Earlier', items: older })

  return groups
}

interface NotificationsPopoverContentProps {
  onClose: () => void
}

function NotificationsPopoverContent({
  onClose,
}: NotificationsPopoverContentProps) {
  const { failures, inProgress, isLoading } = useNotificationFeed()

  const items = [
    ...failures,
    ...inProgress,
  ].sort(byFailedFirstThenDateDesc)
  const groups = groupByPeriod(items)

  return (
    <>
      <PanelHeader>
        Notifications
        <PanelCloseButton
          onClick={onClose}
          aria-label="Close notifications"
          type="button"
        >
          {iconLoader('close', 14, getColor('slate.450'))}
        </PanelCloseButton>
      </PanelHeader>
      <PanelBody>
        {isLoading && <EmptyState>Loading…</EmptyState>}

        {!isLoading && items.length === 0 && <EmptyState>All clear</EmptyState>}

        {!isLoading &&
          groups.map(({ label, items: groupItems }) => (
            <PanelSection key={label}>
              <SectionLabel>{label}</SectionLabel>
              {groupItems.map((action) => (
                <NotificationItem
                  key={action.id}
                  action={action}
                />
              ))}
            </PanelSection>
          ))}
      </PanelBody>
    </>
  )
}

export { NotificationsPopoverContent }
