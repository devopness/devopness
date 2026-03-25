import { useMemo } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  getResourceId,
  ResourceIpAddress,
  ResourceLastActionStatus,
  ResourceName,
  ResourceProvider,
  ResourceServerRegion,
  ResourceStatus,
} from 'src/components/ResourcesSummary/utils'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { ActionButtons } from 'src/components/SubMenu'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import { useServers } from 'src/services/hooks/servers'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'

import { useResourceActions } from './useResourceActions'

interface UseServerSummaryProps {
  projectId: number
  environmentId: number
}

export function useServerSummary({
  projectId,
  environmentId,
}: UseServerSummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const actionsMetadata = useResourceActions('servers')

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useServers({
    environmentId,
    page: environmentId ? (currentPage ?? 1) : undefined,
    options: {
      onSuccess: (response) => {
        setPageCount(response.pageCount ?? 0)
      },
    },
  })

  const data = useMemo(() => {
    return rawData.map((fields) => {
      const resourceId = getResourceId(fields)
      const detailsPageUrl = joinPaths([
        pathname as '/',
        String(resourceId) as ':resourceId',
      ])

      const plainResourceName = getResourceName(fields)
      const name = ResourceName({
        resourceType: 'servers',
        name: plainResourceName,
        detailsPageUrl,
      })

      return {
        ...fields,
        id: resourceId,
        name,
        namePlain: plainResourceName,
        cardHeaderLabel: 'HOSTNAME',
        provider_name_human_readable: ResourceProvider(fields),
        server_region: ResourceServerRegion(fields),
        ip_address: ResourceIpAddress(fields),
        status: ResourceStatus(fields),
        last_action_status: ResourceLastActionStatus(fields),
        actions: (
          <ActionButtons
            navigateUrl={(action) =>
              `/projects/${projectId}/environments/${environmentId}/servers/${resourceId}/${action}`
            }
            actions={{
              enable: true,
              operations: actionsMetadata?.actions,
            }}
          />
        ),
        detailsPageUrl,
      }
    })
  }, [
    rawData,
    pathname,
    projectId,
    environmentId,
    actionsMetadata,
  ])

  const navigateCallback: ResourceSummaryTableProps['navigateCallback'] = (
    action,
    rowData
  ) => {
    const resourceSummaryPath = `/projects/${projectId}/environments/${environmentId}/servers`

    // For servers, map actions to their respective routes
    const actionPathMapper: Record<string, string> = {
      deploy: `${resourceSummaryPath}/${rowData.id}/deploy`,
      'get-status': `${resourceSummaryPath}/${rowData.id}/get-status`,
      restart: `${resourceSummaryPath}/${rowData.id}/restart`,
      'rotate-key': `${resourceSummaryPath}/${rowData.id}/rotate-key`,
      start: `${resourceSummaryPath}/${rowData.id}/start`,
      stop: `${resourceSummaryPath}/${rowData.id}/stop`,
      actions: `${resourceSummaryPath}/${rowData.id}/actions`,
      remove: `${resourceSummaryPath}/${rowData.id}/remove`,
    }

    const targetPath = actionPathMapper[action]

    if (targetPath) {
      navigate({
        to: targetPath as any,
        state: {
          [formatResourceTypePluralToSingular('servers')]: JSON.stringify(
            rawData.find((fields) => getResourceId(fields) === rowData.id)
          ),
        } as any,
      })
    }
  }

  return {
    data,
    schema: RESOURCE_SCHEMAS.servers,
    isLoading,
    pageCount,
    pagination,
    navigateCallback,
    actions: actionsMetadata,
  }
}
