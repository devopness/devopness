import moment from 'moment'
import { actionStatusToColor, actionStatusToIcon } from 'src/constants/action'
import { resourceTypeToIcon } from 'src/constants/resourceTypes'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import type { FeedAction } from 'src/hooks/useNotificationFeed'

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
  ItemTitleResource,
  ItemTitleResourceGroup,
} from './styled'

interface NotificationItemProps {
  action: FeedAction
}

function NotificationItem({ action }: NotificationItemProps) {
  const resourceName =
    action.resource.data && 'name' in action.resource.data
      ? (action.resource.data as { name: string }).name
      : null

  const envName = action.environment?.name ?? null
  const projectName = action.project?.name ?? null
  const context = [
    envName,
    projectName,
  ]
    .filter(Boolean)
    .join(' · ')

  const statusColor = getColor(actionStatusToColor[action.status])
  const timeAgo = moment(action.created_at).fromNow()
  const resourceIcon =
    resourceTypeToIcon[action.resource.type as keyof typeof resourceTypeToIcon]

  const muted = action.status !== 'failed'

  return (
    <ItemRow
      href={action.url_web_permalink}
      $statusColor={statusColor}
      $muted={muted}
    >
      <ItemContent>
        <ItemTitle>
          <ItemTitleOp>{action.type_human_readable}</ItemTitleOp>
          {(resourceIcon || resourceName) && (
            <ItemTitleResourceGroup>
              {resourceIcon &&
                iconLoader(resourceIcon, 11, getColor('slate.450'))}
              {resourceName && (
                <ItemTitleResource>{resourceName}</ItemTitleResource>
              )}
            </ItemTitleResourceGroup>
          )}
        </ItemTitle>
        {context && <ItemContext>{context}</ItemContext>}
      </ItemContent>
      <ItemRight title={moment(action.created_at).format('MMM D, YYYY HH:mm')}>
        <ItemStatus $color={statusColor}>
          {iconLoader(actionStatusToIcon[action.status], 11, statusColor)}
          {action.status_human_readable}
        </ItemStatus>
        <ItemMetaRight>{timeAgo}</ItemMetaRight>
      </ItemRight>
      <ItemChevron>
        {iconLoader('arrowRight', 12, getColor('slate.450'))}
      </ItemChevron>
    </ItemRow>
  )
}

export { NotificationItem }
