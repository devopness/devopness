import { useState } from 'react'
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import moment from 'moment'
import {
  invitationStatusToColor,
  invitationStatusToIcon,
} from 'src/constants/invitation'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'
import { toSearchParams } from 'src/utils/toSearchParams'

import {
  InviteAcceptButton,
  InviteActions,
  InviteRejectButton,
  ItemContent,
  ItemContext,
  ItemMetaRight,
  ItemRight,
  ItemRow,
  ItemStatus,
  ItemTitle,
  ItemTitleOp,
} from './styled'

interface InvitationNotificationItemProps {
  invitation: SdkModels.TeamInvitationRelation
  onClose: () => void
  // May return a Promise (e.g. an SWR revalidation) — handleAccept awaits it
  // before re-enabling the buttons, so it must not be typed as plain `void`.
  onMutated: () => unknown
}

/**
 * Renders a single pending team invitation in the notifications panel, with
 * inline Accept/Reject actions and a click-through to the full invitations
 * screen for anywhere else on the row.
 */
function InvitationNotificationItem({
  invitation,
  onClose,
  onMutated,
}: InvitationNotificationItemProps) {
  const navigate = useNavigate()
  const { notifySuccess, notifyError } = useNotifications()
  const [
    isMutating,
    setIsMutating,
  ] = useState(false)

  const teamName = invitation.team?.name ?? 'a team'
  const invitedBy = invitation.created_by_user?.name
  const statusColor = getColor(invitationStatusToColor[invitation.status])
  const timeAgo = moment(invitation.created_at).fromNow()

  // Clicking the row itself (outside the two buttons below) goes to the
  // full invitations screen, same as NotificationItem's action rows always
  // navigate somewhere on click.
  const handleRowClick = () => {
    onClose()
    navigate({ to: '/profile/teams/invitations' })
  }

  // Calls the SDK directly instead of going through the shared apiMutate/
  // useTeamInvitation flow: apiMutate swallows 402/404/500/503 into a
  // global full-page banner (e.g. a 404 for an already-resolved invite would
  // replace the entire app view), which is wrong for this small inline
  // action — every error here should stay a scoped toast on this item.
  const handleAccept = async (event: React.MouseEvent) => {
    event.stopPropagation()
    setIsMutating(true)
    try {
      await devopnessApi.teamInvitations.acceptTeamInvitation(invitation.id)
      notifySuccess(`Invitation to ${teamName} accepted`)
      // Wait for the list to actually drop this invitation before
      // re-enabling the buttons, so a slow revalidation can't leave an
      // already-accepted row clickable again.
      await onMutated()
    } catch (error) {
      notifyError((error as SdkExceptions.ApiError<unknown>).message)
    } finally {
      setIsMutating(false)
    }
  }

  const handleReject = (event: React.MouseEvent) => {
    event.stopPropagation()
    onClose()

    navigate({
      to: `/team-invitations/${invitation.id}/reject`,
      search: toSearchParams({ team: invitation.team?.name }),
    })
  }

  return (
    <ItemRow
      as="div"
      role="button"
      tabIndex={0}
      data-testid="invitation-row"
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
          <ItemTitleOp>Team invitation</ItemTitleOp>
        </ItemTitle>
        <ItemContext>
          {teamName}
          {invitedBy ? ` · invited by ${invitedBy}` : ''}
        </ItemContext>
      </ItemContent>
      <ItemRight
        title={moment(invitation.created_at).format('MMM D, YYYY HH:mm')}
      >
        <ItemStatus $color={statusColor}>
          {iconLoader(
            invitationStatusToIcon[invitation.status],
            11,
            statusColor
          )}
          {invitation.status_human_readable}
        </ItemStatus>
        <ItemMetaRight>{timeAgo}</ItemMetaRight>
        <InviteActions>
          <InviteAcceptButton
            type="button"
            disabled={isMutating}
            onClick={handleAccept}
          >
            Accept
          </InviteAcceptButton>
          <InviteRejectButton
            type="button"
            disabled={isMutating}
            onClick={handleReject}
          >
            Reject
          </InviteRejectButton>
        </InviteActions>
      </ItemRight>
    </ItemRow>
  )
}

export { InvitationNotificationItem }
