import { useState } from 'react'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import type { FeedItem, NotificationKind } from 'src/hooks/useNotificationFeed'
import {
  feedItemTimestamp,
  isFailedAction,
  NOTIFICATION_KIND_ORDER,
  toActionItem,
  toInvitationItem,
  useNotificationFeed,
} from 'src/hooks/useNotificationFeed'

import { CreditWarningNotificationItem } from './CreditWarningNotificationItem'
import { InvitationNotificationItem } from './InvitationNotificationItem'
import { NotificationItem } from './NotificationItem'
import {
  EmptyState,
  PanelBody,
  PanelCloseButton,
  PanelHeader,
  PanelSection,
  SectionLabel,
  TabButton,
  TabsRow,
} from './styled'

type Tab = 'alerts' | 'invitations'

/** Maps a `FeedItem` to its `NotificationKind`, for priority lookups. */
const itemKind = (item: FeedItem): NotificationKind => {
  if (item.kind === 'invitation') return 'invitation'
  if (item.kind === 'creditWarning') return 'creditWarning'
  return isFailedAction(item.action) ? 'failure' : 'inProgress'
}

/** Lower is more urgent — indexes into the shared `NOTIFICATION_KIND_ORDER`. */
const priority = (item: FeedItem) =>
  NOTIFICATION_KIND_ORDER.indexOf(itemKind(item))

/** Sorts most urgent kind first, then most recent first within a kind. */
const byPriorityThenDateDesc = (a: FeedItem, b: FeedItem) => {
  const priorityDiff = priority(a) - priority(b)
  if (priorityDiff !== 0) return priorityDiff

  return feedItemTimestamp(b) - feedItemTimestamp(a)
}

function groupByPeriod(items: FeedItem[]) {
  const now = Date.now()
  const groups: { label: string; items: FeedItem[] }[] = []

  const today: FeedItem[] = []
  const thisWeek: FeedItem[] = []
  const older: FeedItem[] = []

  for (const item of items) {
    const diff = now - new Date(item.created_at).getTime()
    const hours = diff / (1000 * 60 * 60)
    if (hours < 24) today.push(item)
    else if (hours < 24 * 7) thisWeek.push(item)
    else older.push(item)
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
  const {
    failures,
    inProgress,
    invitations,
    creditWarning,
    mutateInvitations,
    isLoading,
  } = useNotificationFeed()
  const [
    tab,
    setTab,
  ] = useState<Tab>('alerts')

  const allItems = [
    ...failures.map(toActionItem),
    ...inProgress.map(toActionItem),
    ...invitations.map(toInvitationItem),
    ...(creditWarning
      ? [
          creditWarning,
        ]
      : []),
  ].sort(byPriorityThenDateDesc)
  // Alerts = informational, no explicit decision required (actions, credit
  // warnings); Invitations = requires an accept/reject decision. Everything
  // that isn't an invitation belongs in Alerts.
  const items = allItems.filter((item) =>
    tab === 'alerts' ? item.kind !== 'invitation' : item.kind === 'invitation'
  )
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
      <TabsRow>
        <TabButton
          type="button"
          $active={tab === 'alerts'}
          onClick={() => setTab('alerts')}
        >
          Alerts
        </TabButton>
        <TabButton
          type="button"
          $active={tab === 'invitations'}
          onClick={() => setTab('invitations')}
        >
          Invitations
        </TabButton>
      </TabsRow>
      <PanelBody>
        {isLoading && <EmptyState>Loading…</EmptyState>}

        {!isLoading && items.length === 0 && (
          <EmptyState>
            {tab === 'alerts' ? 'No alerts' : 'No pending invitations'}
          </EmptyState>
        )}

        {!isLoading &&
          groups.map(({ label, items: groupItems }) => (
            <PanelSection key={label}>
              <SectionLabel>{label}</SectionLabel>
              {groupItems.map((item) =>
                item.kind === 'action' ? (
                  <NotificationItem
                    key={`a-${item.action.id}`}
                    action={item.action}
                  />
                ) : item.kind === 'invitation' ? (
                  <InvitationNotificationItem
                    key={`i-${item.invitation.id}`}
                    invitation={item.invitation}
                    onClose={onClose}
                    onMutated={mutateInvitations}
                  />
                ) : (
                  <CreditWarningNotificationItem
                    key="c-credit-warning"
                    creditWarning={item.creditWarning}
                    onClose={onClose}
                  />
                )
              )}
            </PanelSection>
          ))}
      </PanelBody>
    </>
  )
}

export { NotificationsPopoverContent }
