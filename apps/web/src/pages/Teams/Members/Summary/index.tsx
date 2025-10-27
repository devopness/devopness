import { useMemo } from 'react'

import { LoadStarship } from '@devopness/ui-react'
import { navigate, useParams } from '@reach/router'

import { EmptyTeamMembersPage } from '../../Members/EmptyPage'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import type { RouteParams } from 'src/constants/routes'
import usePagination from 'src/hooks/usePagination'
import { useTeamMembers } from 'src/services/hooks/teams'
import int from 'src/utils/int'

type MembersSummaryPageParams = Pick<RouteParams, 'teamId' | 'projectId'>

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

function MembersSummary() {
  const { teamId, projectId } = useParams<MembersSummaryPageParams>()

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const {
    data: members,
    isLoading,
    pageCount,
  } = useTeamMembers({
    teamId: int(teamId),
    page: currentPage ?? undefined,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  const tableData = useMemo(
    () =>
      members?.map((member) => {
        const formattedName = (
          <NavigationLink
            to={`/projects/${projectId}/teams/${teamId}/members/${member.user.id}`}
          >
            {member.user.name}
          </NavigationLink>
        )

        return {
          id: member.user.id,
          name: formattedName,
          email: member.user.email,
        }
      }),
    [
      members,
      projectId,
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
    ],
    []
  )

  if (isLoading) {
    return <LoadStarship />
  }

  if (!members.length) {
    return (
      <EmptyTeamMembersPage
        url={`/projects/${projectId}/teams/${teamId}/invitations/add`}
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
      navigateCallback={(action) => {
        if (action === 'invite') {
          navigate(`/projects/${projectId}/teams/${teamId}/invitations/add`)
        }
      }}
      actions={{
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

export { MembersSummary }
