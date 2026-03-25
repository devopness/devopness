import { useMemo } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  getResourceId,
  ResourceLastActionStatus,
  ResourceName,
} from 'src/components/ResourcesSummary/utils'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import { useServices } from 'src/services/hooks/services/serviceList'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'

import { useResourceActions } from './useResourceActions'

interface UseServiceSummaryProps {
  projectId: number
  environmentId: number
}

export function useServiceSummary({
  projectId,
  environmentId,
}: UseServiceSummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const actionsMetadata = useResourceActions('services')

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useServices({
    environmentId,
    page: environmentId ? (currentPage ?? 1) : undefined,
    options: {
      onSuccess: (response) => {
        setPageCount(response.pageCount ?? 0)
      },
    },
  })

  const navigateCallback: ResourceSummaryTableProps['navigateCallback'] = (
    action,
    rowData
  ) => {
    const resourceSummaryPath = `/projects/${projectId}/environments/${environmentId}/services`

    // Map actions to their respective routes
    const actionPathMapper: Record<string, string> = {
      deploy: `${resourceSummaryPath}/${rowData.id}/deploy`,
      'get-status': `${resourceSummaryPath}/${rowData.id}/get-status`,
      reload: `${resourceSummaryPath}/${rowData.id}/reload`,
      restart: `${resourceSummaryPath}/${rowData.id}/restart`,
      start: `${resourceSummaryPath}/${rowData.id}/start`,
      stop: `${resourceSummaryPath}/${rowData.id}/stop`,
      'view-previous-actions': `${resourceSummaryPath}/${rowData.id}/actions`,
    }

    const targetPath = actionPathMapper[action]

    if (targetPath) {
      navigate({
        to: targetPath as any,
        state: {
          [formatResourceTypePluralToSingular('services')]: JSON.stringify(
            rawData.find((fields) => getResourceId(fields) === rowData.id)
          ),
        } as any,
      })
    }
  }

  const data = useMemo(() => {
    return rawData.map((fields) => {
      const resourceId = getResourceId(fields)
      const detailsPageUrl = joinPaths([
        pathname as '/',
        String(resourceId) as ':resourceId',
      ])

      const plainResourceName = getResourceName(fields)
      const name = ResourceName({
        resourceType: 'services',
        name: plainResourceName,
        detailsPageUrl,
      })

      return {
        ...fields,
        id: resourceId,
        name,
        namePlain: plainResourceName,
        cardHeaderLabel: 'NAME',
        version: fields.version,
        last_action_status: ResourceLastActionStatus(fields),
        detailsPageUrl,
      }
    })
  }, [
    rawData,
    pathname,
  ])

  return {
    data,
    schema: RESOURCE_SCHEMAS.services,
    isLoading,
    pageCount,
    pagination,
    navigateCallback,
    actions: actionsMetadata,
  }
}
