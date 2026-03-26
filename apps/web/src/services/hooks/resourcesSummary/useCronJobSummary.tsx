import { useMemo } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  getResourceId,
  ResourceFrequency,
  ResourceLastActionStatus,
  ResourceName,
} from 'src/components/ResourcesSummary/utils'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import { useCronJobs } from 'src/services/hooks/cronjobs/cronjobList'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'

interface UseCronJobSummaryProps {
  projectId: number
  environmentId: number
}

export function useCronJobSummary({
  projectId,
  environmentId,
}: UseCronJobSummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useCronJobs({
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
        resourceType: 'cronjobs',
        name: plainResourceName,
        detailsPageUrl,
      })

      return {
        ...fields,
        id: resourceId,
        name,
        namePlain: plainResourceName,
        cardHeaderLabel: 'NAME',
        pattern: ResourceFrequency(fields),
        last_action_status: ResourceLastActionStatus(fields),
        detailsPageUrl,
      }
    })
  }, [
    rawData,
    pathname,
  ])

  const navigateCallback: ResourceSummaryTableProps['navigateCallback'] = (
    action,
    rowData
  ) => {
    const resourceSummaryPath = `/projects/${projectId}/environments/${environmentId}/cronjobs`

    if (action === 'deploy' || action === 'remove') {
      navigate({
        to: `${resourceSummaryPath}/${rowData.id}/${action}` as any,
        state: {
          [formatResourceTypePluralToSingular('cronjobs')]: JSON.stringify(
            rawData.find((fields) => getResourceId(fields) === rowData.id)
          ),
        } as any,
      })
    }
  }

  return {
    data,
    schema: RESOURCE_SCHEMAS.cronjobs,
    isLoading,
    pageCount,
    pagination,
    actions: { deploy: true },
    navigateCallback,
  }
}
