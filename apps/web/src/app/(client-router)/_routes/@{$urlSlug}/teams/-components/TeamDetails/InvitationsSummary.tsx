import { useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import type { DetailsContentProps } from '@devopness/ui-react'
import { getColor, LoadStarship, ViewDetailsContent } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { capitalize } from 'lodash'
import NavigationLink from 'src/components/NavigationLink'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import {
  invitationStatusToColor,
  invitationStatusToIcon,
} from 'src/constants/invitation'
import usePagination from 'src/hooks/usePagination'
import { useTeamInvitations } from 'src/services/hooks/teams'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

import { InvitationsEmptySummary } from './EmptySummary'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

type InvitationTargetField = Partial<
  Pick<
    DetailsContentProps,
    | 'value'
    | 'url'
    | 'isCopyToClipboard'
    | 'shouldDisableTextWrap'
    | 'isResourceUrl'
  >
>

function getInvitationTargetFieldSettings(
  data: SdkModels.InvitationRelation
): InvitationTargetField {
  const defaultFieldSettings: InvitationTargetField = {
    isCopyToClipboard: true,
    shouldDisableTextWrap: true,
  }

  const invitation = data

  if (!isDefined(invitation.type)) return defaultFieldSettings

  if (invitation.type === SdkModels.TeamInvitationType.Private) {
    return {
      ...defaultFieldSettings,
      value: invitation.email ?? undefined,
    }
  }

  if (invitation.type === SdkModels.TeamInvitationType.Public) {
    return {
      ...defaultFieldSettings,
      value: 'Link to Invitation',
      url: invitation.public_accept_url ?? undefined,
      isResourceUrl: false,
    }
  }

  return defaultFieldSettings
}

interface TeamDetailsInvitationsSummaryProps {
  urlSlug: string
  teamId: number
}

function TeamDetailsInvitationsSummary({
  urlSlug,
  teamId,
}: TeamDetailsInvitationsSummaryProps) {
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const {
    data: invitations,
    isLoading,
    pageCount,
  } = useTeamInvitations({
    teamId: teamId,
    page: currentPage ?? 1,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  const preFormattedInvitations = useMemo(
    () =>
      invitations?.map((invitation) => {
        const targetSettings = getInvitationTargetFieldSettings(invitation)

        const statusIcon = {
          name: invitationStatusToIcon[invitation.status],
          color: getColor(invitationStatusToColor[invitation.status]),
        }

        return {
          ...invitation,
          namePlain: invitation.email || `Invitation ${invitation.id}`,
          cardHeaderLabel: 'Target',
          type: capitalize(invitation.type),
          target: (
            <ViewDetailsContent
              navigationComponent={NavigationLink}
              {...targetSettings}
              value={targetSettings.value}
            />
          ),
          created_at: formatDateTime(invitation.created_at),
          expires_at: formatDateTime(invitation.expires_at),
          status: (
            <ViewDetailsContent
              icon={statusIcon}
              value={invitation.status_human_readable}
            />
          ),
        }
      }),
    [
      invitations,
    ]
  )

  const invitationsSchema: TableSchemaColumn[] = useMemo(
    () => [
      {
        name: 'target',
        header: 'Target',
      },
      {
        name: 'type',
        header: 'Type',
        label: 'Type',
      },
      {
        name: 'created_at',
        header: 'Created at',
        label: 'Created at',
      },
      {
        name: 'expires_at',
        header: 'Expires at',
        label: 'Expires at',
      },
      {
        name: 'status',
        header: 'Status',
        label: 'Status',
      },
    ],
    []
  )

  if (isLoading) {
    return <LoadStarship />
  }

  const addInvitationUrl = `/@${urlSlug}/teams/${teamId}/invitations/add`

  if (!invitations.length) {
    return <InvitationsEmptySummary url={addInvitationUrl} />
  }

  return (
    <ResourcesSummary
      data={preFormattedInvitations || []}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={invitationsSchema}
      primaryActionType="invite"
      onAdd={() => navigate({ to: addInvitationUrl })}
      navigateCallback={(action, row) => {
        if (action === 'invite') return navigate({ to: addInvitationUrl })

        if (action === 'remove') {
          navigate({
            to: `/@${urlSlug}/teams/${teamId}/invitations/${row.id}/remove`,
          })
        }
      }}
      actions={{
        remove: true,
        customActions: [
          {
            name: 'invite',
            label: 'Invite Member',
            icon: 'plus',
            inHeader: true,
          },
        ],
      }}
      resourceTypeHumanReadable="invitation"
    />
  )
}

export { TeamDetailsInvitationsSummary }
