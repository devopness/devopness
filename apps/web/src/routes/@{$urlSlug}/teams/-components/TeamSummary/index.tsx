import { useMemo } from 'react'
import { useMediaQuery } from '@mui/material'
import { useNavigate } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import usePagination from 'src/hooks/usePagination'
import { useTeams } from 'src/services/hooks/teams'
import { formatDateTime } from 'src/utils/timeFormatters'

import { OrganizationTeamMobileCards } from '../TeamsMobileCards'
import { EmptyState } from './EmptyState'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

interface TeamSummaryProps {
  urlSlug: string
}

function TeamSummary({ urlSlug }: TeamSummaryProps) {
  const navigate = useNavigate()
  const isMobile = useMediaQuery('(max-width:600px)')
  const { isLoading: isLoadingPermissions, isUserAllowedTo } =
    useUserPermissions({ organizationId: urlSlug })

  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const {
    data: teams,
    isLoading,
    pageCount,
  } = useTeams({
    urlSlug,
    page: currentPage ?? 1,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  const preFormattedData = useMemo(
    () =>
      (teams || []).map((team) => {
        const formattedName = (
          <NavigationLink
            to={`/@${urlSlug}/teams/${team.id}`}
            target="_self"
            hideExternalUrlIcon
          >
            {team.name}
          </NavigationLink>
        )

        return {
          id: team.id,
          name: formattedName,
          createdBy: team.created_by_user?.name ?? '-',
          createdAt: formatDateTime(team.created_at),
        }
      }),
    [teams, urlSlug]
  )

  const teamsSchema: TableSchemaColumn[] = useMemo(
    () => [
      {
        name: 'name',
        header: 'Name',
      },
      {
        name: 'createdBy',
        header: 'Created By',
      },
      {
        name: 'createdAt',
        header: 'Created At',
      },
    ],
    []
  )

  if (isMobile) {
    return (
      <OrganizationTeamMobileCards
        teams={teams}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        urlSlug={urlSlug}
      />
    )
  }

  if (!isLoading && !teams.length) {
    return (
      <EmptyState
        url={`/@${urlSlug}/teams/add`}
        disabled={isLoadingPermissions || !isUserAllowedTo('team:create')}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={preFormattedData}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={teamsSchema}
      navigateCallback={(action, rowData) => {
        if (action === 'remove') {
          navigate({
            to: `/@${urlSlug}/teams/${rowData.id}/remove`,
          })
        }
      }}
      resourceTypeHumanReadable="team"
    />
  )
}

export { TeamSummary }
