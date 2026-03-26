import { useMemo } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import { capitalize } from 'lodash'
import {
  getResourceId,
  getResourceProjectId,
  ResourceCidrBlock,
  ResourceLastActionStatus,
  ResourceName,
  ResourceNetworkRegion,
  ResourceProvider,
  ResourceSubnetZone,
} from 'src/components/ResourcesSummary/utils'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import { useSubnets } from 'src/services/hooks/subnets/subnetList'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
import { formatDateTime } from 'src/utils/timeFormatters'

interface UseSubnetSummaryProps {
  projectId: number
  environmentId: number
}

export function useSubnetSummary({
  projectId,
  environmentId,
}: UseSubnetSummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useSubnets({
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
    const resourceSummaryPath = `/projects/${projectId}/environments/${environmentId}/subnets`

    if (action === 'get-status' || action === 'remove') {
      navigate({
        to: `${resourceSummaryPath}/${rowData.id}/${action}` as any,
        state: {
          [formatResourceTypePluralToSingular('subnets')]: JSON.stringify(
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
        resourceType: 'subnets',
        name: plainResourceName,
        detailsPageUrl,
      })

      return {
        ...fields,
        id: resourceId,
        projectId: getResourceProjectId(fields),
        name,
        namePlain: plainResourceName,
        cardHeaderLabel: 'NAME',
        provider_name_human_readable: ResourceProvider(fields),
        network_region: ResourceNetworkRegion(fields),
        subnet_zone: ResourceSubnetZone(fields),
        cidr_block: ResourceCidrBlock(fields),
        type: capitalize(fields.type),
        last_action_status: ResourceLastActionStatus(fields),
        created_at: formatDateTime(fields.created_at),
        updated_at: formatDateTime(fields.updated_at),
        detailsPageUrl,
      }
    })
  }, [
    rawData,
    pathname,
  ])

  return {
    data,
    schema: RESOURCE_SCHEMAS.subnets,
    isLoading,
    pageCount,
    pagination,
    navigateCallback,
  }
}
