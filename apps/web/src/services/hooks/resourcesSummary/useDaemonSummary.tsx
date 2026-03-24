import React, { useMemo } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  getResourceId,
  ResourceLastActionStatus,
  ResourceName,
  ResourceStatus,
} from 'src/components/ResourcesSummary/utils'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { ActionButtons } from 'src/components/SubMenu'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import { useDaemons } from 'src/services/hooks/daemons/daemonList'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'

import { useResourceActions } from './useResourceActions'

interface UseDaemonSummaryProps {
  projectId: number
  environmentId: number
}

export function useDaemonSummary({
  projectId,
  environmentId,
}: UseDaemonSummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const actionsMetadata = useResourceActions('daemons')

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useDaemons({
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
        resourceType: 'daemons',
        name: plainResourceName,
        detailsPageUrl,
      })

      return {
        ...fields,
        id: resourceId,
        name,
        namePlain: plainResourceName,
        cardHeaderLabel: 'NAME',
        status: ResourceStatus(fields),
        last_action_status: ResourceLastActionStatus(fields),
        actions: (
          <ActionButtons
            navigateUrl={(action) =>
              `/projects/${projectId}/environments/${environmentId}/daemons/${resourceId}/${action}`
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
    const resourceSummaryPath = `/projects/${projectId}/environments/${environmentId}/daemons`

    if (action === 'deploy' || action === 'remove') {
      navigate({
        to: `${resourceSummaryPath}/${rowData.id}/${action}` as any,
        state: {
          [formatResourceTypePluralToSingular('daemons')]: JSON.stringify(
            rawData.find((fields) => getResourceId(fields) === rowData.id)
          ),
        } as any,
      })
    }
  }

  return {
    data,
    schema: RESOURCE_SCHEMAS.daemons,
    isLoading,
    pageCount,
    pagination,
    navigateCallback,
    actions: actionsMetadata,
  }
}
