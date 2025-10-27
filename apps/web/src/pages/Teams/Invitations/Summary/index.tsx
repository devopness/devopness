import { useMemo } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { getColor, LoadStarship } from '@devopness/ui-react'
import { navigate, useParams } from '@reach/router'
import { capitalize } from 'lodash'

import { EmptyTeamMembersPage } from '../../Members/EmptyPage'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { DetailsContent } from 'src/components/ViewDetails'
import {
  invitationStatusToColor,
  invitationStatusToIcon,
} from 'src/constants/invitation'
import type { RouteParams } from 'src/constants/routes'
import usePagination from 'src/hooks/usePagination'
import { useTeamInvitations } from 'src/services/hooks/teams'
import int from 'src/utils/int'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

type InvitationsSummaryPageParams = Pick<RouteParams, 'teamId' | 'projectId'>

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

type InvitationTargetField = {
  value?: string
  url?: string
  copyToClipboard?: boolean
  disableTextWrap?: boolean
  isResourceUrl?: boolean
}

function getInvitationTargetFieldSettings(
  data: SdkModels.InvitationRelation
): InvitationTargetField {
  const defaultFieldSettings: InvitationTargetField = {
    copyToClipboard: true,
    disableTextWrap: true,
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
    const baseUrl = process.env.DEVOPNESS_URL_WEB_APP as string

    const inviteUrl = new URL(
      `/teams-invitations/${invitation.id}/accept`,
      baseUrl
    )

    inviteUrl.search = new URLSearchParams({
      token: invitation.token as string,
      team: invitation.team?.name ?? '',
      project: invitation.project?.name ?? '',
    }).toString()

    return {
      ...defaultFieldSettings,
      value: 'Link to Invitation',
      url: inviteUrl.toString(),
      isResourceUrl: false,
    }
  }

  return defaultFieldSettings
}

function InvitationsSummary() {
  const { teamId, projectId } = useParams<InvitationsSummaryPageParams>()

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const {
    data: invitations,
    isLoading,
    pageCount,
  } = useTeamInvitations({
    teamId: int(teamId),
    page: currentPage ?? undefined,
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
          type: capitalize(invitation.type),
          target: (
            <DetailsContent
              {...targetSettings}
              value={targetSettings.value}
            />
          ),
          created_at: formatDateTime(invitation.created_at),
          expires_at: formatDateTime(invitation.expires_at),
          status: (
            <DetailsContent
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
        name: 'type',
        header: 'Type',
      },
      {
        name: 'target',
        header: 'Target',
      },
      {
        name: 'created_at',
        header: 'Created at',
      },
      {
        name: 'expires_at',
        header: 'Expires at',
      },
      {
        name: 'status',
        header: 'Status',
      },
    ],
    []
  )

  if (isLoading) {
    return <LoadStarship />
  }

  if (!invitations.length) {
    return (
      <EmptyTeamMembersPage
        url={`/projects/${projectId}/teams/${teamId}/invitations/add`}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={preFormattedInvitations || []}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={invitationsSchema}
      navigateCallback={(action, row) => {
        if (action === 'remove') {
          navigate(
            `/projects/${projectId}/teams/${teamId}/invitations/${row.id}/remove`
          )
        }

        if (action === 'invite') {
          navigate(`/projects/${projectId}/teams/${teamId}/invitations/add`)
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

export { InvitationsSummary }
