import { useMemo } from 'react'
import {
  Button,
  getColor,
  LoadStarship,
  ViewDetailsContent,
} from '@devopness/ui-react'
import { useMediaQuery } from '@mui/material'
import { Link, useNavigate } from '@tanstack/react-router'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import {
  EmptyPage,
  resourceTypePluralToDescription,
} from 'src/components/ResourcesSummary/emptyPage'
import {
  formatResourceTypePluralToSingular,
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import { getResourceTypePluralFromUrl } from 'src/helpers/resourceType'
import usePagination from 'src/hooks/usePagination'
import { useUserOAuthClients } from 'src/services/hooks/user'
import { formatDateTime } from 'src/utils/timeFormatters'

import { ConnectedAppsMobileCards } from './ConnectedAppsMobileCards'

type TableSchemaColumn = ResourceSummaryTableProps['schema'][0]

function ConnectedAppsEmptyState() {
  const resourceType = 'connected-apps' as ResourceTypePlural
  const singularResourceType = formatResourceTypePluralToSingular(resourceType)
  const plural = resourceTypePluralToHumanReadablePlural[resourceType]

  return (
    <EmptyPage
      icon={resourceTypeToIcon[singularResourceType]}
      title={`No ${plural} yet`}
      subtitle={`Apps you authorize with OAuth appear here and can be disconnected at any time.`}
      description={resourceTypePluralToDescription[resourceType]}
      buttonProps={{
        label: `learn about ${plural.toLowerCase()}`,
        url: import.meta.env.VITE_DEVOPNESS_URL_DOCS,
      }}
    />
  )
}

function ConnectedAppsSummary() {
  const isMobile = useMediaQuery('(max-width:600px)')
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })
  const resourceType = getResourceTypePluralFromUrl(location.pathname)
  const navigate = useNavigate()

  const {
    data: clients,
    isLoading,
    pageCount,
  } = useUserOAuthClients({
    page: currentPage,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

  const preFormattedClients = useMemo(
    () =>
      (clients || []).map((client) => ({
        ...client,
        id: client.client_id,
        namePlain: client.name,
        name: (
          <Link to={`/profile/connected-apps/${client.client_id}` as string}>
            {client.name}
          </Link>
        ),
        connected_at: formatDateTime(client.connected_at),
        last_connection_at: client.last_connection_at
          ? formatDateTime(client.last_connection_at)
          : '-',
        connection_active: (
          <ViewDetailsContent
            value={client.connection_active ? 'Active' : 'Inactive'}
            icon={{
              name: client.connection_active ? 'success' : 'warning',
              color: getColor(
                client.connection_active ? 'green.600' : 'orange.500'
              ),
            }}
            tooltip={
              client.connection_active
                ? 'This client still has a valid access or refresh token and can act on your behalf.'
                : 'All tokens for this client have expired. It can no longer call the API until you authorize it again.'
            }
          />
        ),
        disconnect: (
          <Button
            typeSize="medium"
            backgroundColor={getColor('red.500')}
            borderColor={getColor('red.500')}
            onClick={() =>
              navigate({
                to: `/profile/connected-apps/${client.client_id}/disconnect`,
              })
            }
          >
            Disconnect
          </Button>
        ),
      })),
    [clients, navigate]
  )

  const clientsSchema: TableSchemaColumn[] = useMemo(
    () => [
      { name: 'name', header: 'Name' },
      { name: 'connected_at', header: 'Connected at' },
      { name: 'last_connection_at', header: 'Last Connection' },
      { name: 'connection_active', header: 'Connection Active' },
      { name: 'disconnect', header: '' },
    ],
    []
  )

  if (isLoading) {
    return <LoadStarship />
  }

  if (!clients.length) {
    return <ConnectedAppsEmptyState />
  }

  if (isMobile) {
    return (
      <ConnectedAppsMobileCards
        clients={preFormattedClients}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
      />
    )
  }

  return (
    <ResourceSummaryTable
      data={preFormattedClients}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      schema={clientsSchema}
      navigateCallback={() => {}}
      resourceTypeHumanReadable={formatTextToSingular(
        resourceTypePluralToHumanReadablePlural[
          resourceType as ResourceTypePlural
        ]
      )}
    />
  )
}

export { ConnectedAppsSummary }
