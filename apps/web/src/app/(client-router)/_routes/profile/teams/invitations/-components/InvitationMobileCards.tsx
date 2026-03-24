import { Button } from '@devopness/ui-react'
import type { ResourceDataCardProps } from 'src/components/Resources/ResourceDataCard'
import { ResourceDataCardList } from 'src/components/Resources/ResourceDataCard/List'
import { ActionsContainer } from 'src/components/Resources/ResourceDataCard/styled'
import { DetailsContent } from 'src/components/ViewDetails'
import {
  invitationStatusToColor,
  invitationStatusToIcon,
} from 'src/constants/invitation'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { useTeamInvitation } from 'src/services/hooks/userTeamInvitations'
import { getTextContent } from 'src/utils/getTextContent'
import { formatDateTime } from 'src/utils/timeFormatters'

interface InvitationMobileCardsProps {
  invitations: any[]
  isLoading?: boolean
  pageCount?: number
  pagination?: any
  emptyTableImage?: string
  emptyTableMessage?: string
}

export function InvitationMobileCards({
  invitations,
  isLoading,
  pageCount,
  pagination,
  emptyTableImage,
  emptyTableMessage,
}: InvitationMobileCardsProps) {
  const { accept, reject, isMutating } = useTeamInvitation()
  const { notifySuccess } = useNotifications()

  const handleAccept = (invitation: any) => {
    accept(invitation.id, () => {
      notifySuccess('Invitation accepted successfully')
    })
  }

  const handleReject = (invitation: any) => {
    reject(invitation.id, () => {
      notifySuccess('Invitation rejected successfully')
    })
  }

  const cards: ResourceDataCardProps[] = (invitations || []).map(
    (invitation) => {
      const organizationName = getTextContent(
        invitation.organization_name || invitation.organization?.name || '-'
      )
      const teamName = getTextContent(
        invitation.team_name || invitation.team?.name || '-'
      )

      const nameHash = teamName
        .split('')
        .reduce((sum: number, char: string) => sum + char.charCodeAt(0), 0)

      return {
        title: teamName,
        headerLabel: 'TEAM NAME',
        prefixNode: teamName.charAt(0).toUpperCase(),
        prefixBackgroundColor: getMiniCardBackground(nameHash),
        items: [
          {
            label: 'Organization Name',
            value: <DetailsContent value={organizationName} />,
          },
          {
            label: 'Status',
            value: (
              <DetailsContent
                value={
                  invitation.team_invitation_status_human_readable ||
                  invitation.status_human_readable
                }
                icon={
                  invitation.status || invitation.team_invitation_status
                    ? {
                        name: invitationStatusToIcon[
                          (invitation.status ||
                            invitation.team_invitation_status) as keyof typeof invitationStatusToIcon
                        ],
                        color: getColor(
                          invitationStatusToColor[
                            (invitation.status ||
                              invitation.team_invitation_status) as keyof typeof invitationStatusToColor
                          ]
                        ),
                      }
                    : undefined
                }
              />
            ),
          },
          {
            label: 'Expires At',
            value: (
              <DetailsContent value={formatDateTime(invitation.expires_at)} />
            ),
          },
          {
            label: 'Created At',
            value: (
              <DetailsContent value={formatDateTime(invitation.created_at)} />
            ),
          },
        ],
        actions: (
          <ActionsContainer>
            <Button
              type="button"
              typeSize="medium"
              disabled={isMutating}
              onClick={() => handleAccept(invitation)}
            >
              accept
            </Button>
            <Button
              typeSize="medium"
              icon="delete"
              borderColor={getColor('red.500')}
              backgroundColor={getColor('red.500')}
              disabled={isMutating}
              onClick={() => handleReject(invitation)}
            >
              reject
            </Button>
          </ActionsContainer>
        ),
      }
    }
  )

  return (
    <ResourceDataCardList
      cards={cards}
      isLoading={Boolean(isLoading)}
      pageCount={pageCount}
      pagination={pagination}
      emptyTableImage={emptyTableImage}
      emptyTableMessage={emptyTableMessage}
      paddingTop="40px"
    />
  )
}
