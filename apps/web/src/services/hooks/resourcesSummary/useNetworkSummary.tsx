import { useMemo } from 'react'
import { Button } from '@devopness/ui-react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import { ActionsContainer } from 'src/components/Resources/ResourceDataCard/styled'
import {
  getResourceId,
  getResourceProjectId,
  ResourceCidrBlock,
  ResourceLastActionStatus,
  ResourceName,
  ResourceNetworkRegion,
  ResourceProvider,
} from 'src/components/ResourcesSummary/utils'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import { useNetworks } from 'src/services/hooks/networks/networkList'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
import { formatDateTime } from 'src/utils/timeFormatters'

import { useResourceActions } from './useResourceActions'

interface UseNetworkSummaryProps {
  projectId: number
  environmentId: number
}

export function useNetworkSummary({
  projectId,
  environmentId,
}: UseNetworkSummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useNetworks({
    environmentId,
    page: environmentId ? (currentPage ?? 1) : undefined,
    options: {
      onSuccess: (response) => {
        setPageCount(response.pageCount ?? 0)
      },
    },
  })

  const actions = useResourceActions('networks')

  const data = useMemo(() => {
    return rawData.map((fields) => {
      const resourceId = getResourceId(fields)
      const detailsPageUrl = joinPaths([
        pathname as '/',
        String(resourceId) as ':resourceId',
      ])

      const plainResourceName = getResourceName(fields)
      const name = ResourceName({
        resourceType: 'networks',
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
        cidr_block: ResourceCidrBlock(fields),
        last_action_status: ResourceLastActionStatus(fields),
        created_at: formatDateTime(fields.created_at),
        updated_at: formatDateTime(fields.updated_at),
        actions: (
          <ActionsContainer>
            <Button onClick={() => navigateCallback('get-status', fields)}>
              get status
            </Button>
          </ActionsContainer>
        ),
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
    const resourceSummaryPath = `/projects/${projectId}/environments/${environmentId}/networks`

    if (action === 'get-status' || action === 'remove') {
      navigate({
        to: `${resourceSummaryPath}/${rowData.id}/${action}` as any,
        state: {
          [formatResourceTypePluralToSingular('networks')]: JSON.stringify(
            rawData.find((fields) => getResourceId(fields) === rowData.id)
          ),
        } as any,
      })
    }
  }

  return {
    data,
    schema: RESOURCE_SCHEMAS.networks,
    isLoading,
    pageCount,
    pagination,
    navigateCallback,
    actions,
  }
}
