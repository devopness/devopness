import { useMemo } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  getResourceId,
  getResourceProjectId,
  ResourceCidrBlock,
  ResourceDirection,
  ResourceLastActionStatus,
  ResourceName,
  ResourceNetworkRulePort,
  ResourceProtocol,
} from 'src/components/ResourcesSummary/utils'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import { useNetworkRules } from 'src/services/hooks/networkRules/networkRuleList'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'

interface UseNetworkRuleSummaryProps {
  projectId: number
  environmentId: number
}

export function useNetworkRuleSummary({
  projectId,
  environmentId,
}: UseNetworkRuleSummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useNetworkRules({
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
        resourceType: 'network-rules',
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
        cidr_block: ResourceCidrBlock(fields),
        network_rule_port: ResourceNetworkRulePort(fields),
        protocol: ResourceProtocol(fields),
        direction: ResourceDirection(fields),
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
    const resourceSummaryPath = `/projects/${projectId}/environments/${environmentId}/network-rules`

    if (action === 'deploy') {
      navigate({
        to: `${resourceSummaryPath}/${rowData.id}/deploy` as any,
        state: {
          [formatResourceTypePluralToSingular('network-rules')]: JSON.stringify(
            rawData.find((fields) => getResourceId(fields) === rowData.id)
          ),
        } as any,
      })
    }
  }

  return {
    data,
    schema: RESOURCE_SCHEMAS['network-rules'],
    isLoading,
    pageCount,
    pagination,
    navigateCallback,
    actions: { deploy: true },
  }
}
