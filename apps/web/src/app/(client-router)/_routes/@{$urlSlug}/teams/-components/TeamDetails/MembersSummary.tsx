import { useMemo } from 'react'
import { LoadStarship } from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import usePagination from 'src/hooks/usePagination'
import { useTeamMembers } from 'src/services/hooks/teams'
import { formatDateTime } from 'src/utils/timeFormatters'

import { MembersEmptySummary } from './EmptySummary'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

interface TeamDetailsMembersSummaryProps {
  urlSlug: string
  teamId: number
}

function TeamDetailsMembersSummary({
  urlSlug,
  teamId,
}: TeamDetailsMembersSummaryProps) {
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const {
    data: members,
    isLoading,
    pageCount,
  } = useTeamMembers({
    teamId: teamId,
    page: currentPage ?? 1,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  const tableData = useMemo(
    () =>
      members
        ?.filter((member) => member.user !== null)
        .map((member) => {
          const detailsPageUrl = `/@${urlSlug}/teams/${teamId}/members/${member.user!.id}`

          const formattedName = (
            <NavigationLink to={detailsPageUrl}>
              {member.user!.name}
            </NavigationLink>
          )

          return {
            id: member.user!.id,
            name: formattedName,
            namePlain: member.user!.name,
            cardHeaderLabel: 'Name',
            detailsPageUrl,
            email: member.user!.email,
            joined_at: formatDateTime(member.created_at),
          }
        }),
    [
      members,
      urlSlug,
      teamId,
    ]
  )

  const membersSchema: TableSchemaColumn[] = useMemo(
    () => [
      {
        name: 'name',
        header: 'Name',
      },
      {
        name: 'email',
        header: 'Email',
        label: 'Email',
      },
      {
        name: 'joined_at',
        header: 'Joined at',
        label: 'Joined at',
      },
    ],
    []
  )

  if (isLoading) {
    return <LoadStarship />
  }

  const addMemberUrl = `/@${urlSlug}/teams/${teamId}/invitations/add`

  if (!members.length) {
    return <MembersEmptySummary url={addMemberUrl} />
  }

  return (
    <ResourcesSummary
      data={tableData || []}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={membersSchema}
      primaryActionType="invite"
      onAdd={() => navigate({ to: addMemberUrl })}
      navigateCallback={(action, rowData) => {
        if (action === 'invite') return navigate({ to: addMemberUrl })

        if (action === 'remove') {
          navigate({
            to: `/@${urlSlug}/teams/${teamId}/members/${rowData.id}/remove`,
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
      resourceTypeHumanReadable="member"
    />
  )
}

export { TeamDetailsMembersSummary }
