import { useMemo } from 'react'
import { LoadStarship } from '@devopness/ui-react'
import { useNavigate, useParams } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import usePagination from 'src/hooks/usePagination'
import { useTeamMembers } from 'src/services/hooks/teams'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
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
          const formattedName = (
            <NavigationLink
              to={`/@${urlSlug}/teams/${teamId}/members/${member.user!.id}`}
            >
              {member.user!.name}
            </NavigationLink>
          )

          return {
            id: member.user!.id,
            name: formattedName,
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
      },
      {
        name: 'joined_at',
        header: 'Joined at',
      },
    ],
    []
  )

  if (isLoading) {
    return <LoadStarship />
  }

  if (!members.length) {
    return (
      <MembersEmptySummary
        url={`/@${urlSlug}/teams/${teamId}/invitations/add`}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={tableData || []}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={membersSchema}
      navigateCallback={(action, rowData) => {
        if (action === 'remove') {
          navigate({
            to: `/@${urlSlug}/teams/${teamId}/members/${rowData.id}/remove`,
          })
        }

        if (action === 'invite') {
          navigate({
            to: `/@${urlSlug}/teams/${teamId}/invitations/add`,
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

export { TeamDetailsMembersSummary }
