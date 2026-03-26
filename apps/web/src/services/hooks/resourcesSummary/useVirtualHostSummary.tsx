import { useMemo } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  getResourceId,
  getResourceProjectId,
  ResourceLastActionStatus,
  ResourceName,
  ResourceSslCertificate,
  resourceSummaryToDetails,
} from 'src/components/ResourcesSummary/utils'
import type {
  NavigateCallbackProps,
  ResourceSummaryTableProps,
} from 'src/components/ResourceSummaryTable/types'
import usePagination from 'src/hooks/usePagination'
import { useResourceActions } from 'src/services/hooks/resourcesSummary/useResourceActions'
import { useVirtualHosts } from 'src/services/hooks/virtualHosts/virtualHostList'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'

interface UseVirtualHostSummaryProps {
  projectId: number
  environmentId: number
}

export function useVirtualHostSummary({
  projectId,
  environmentId,
}: UseVirtualHostSummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const actions = useResourceActions('virtual-hosts')

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useVirtualHosts({
    environmentId,
    page: environmentId ? (currentPage ?? 1) : undefined,
    options: {
      onSuccess: (response) => {
        setPageCount(response.pageCount ?? 0)
      },
    },
  })

  const navigateCallback: NavigateCallbackProps = (action, row) => {
    const resourceSummaryPath = joinPaths([
      '/projects',
      String(projectId) as ':projectId',
      'environments',
      String(environmentId) as ':environmentId',
      'virtual-hosts',
    ])

    if (action === 'remove') {
      navigate({
        href: joinPaths([
          resourceSummaryPath,
          String(row.id) as ':resourceId',
          'remove',
        ]),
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
        resourceType: 'virtual-hosts',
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
        type_human_readable: resourceSummaryToDetails(
          'type_human_readable',
          fields as any
        ),
        root_directory: resourceSummaryToDetails(
          'root_directory',
          fields as any
        ),
        application_listen_address: resourceSummaryToDetails(
          'application_listen_address',
          fields as any
        ),
        ssl_certificate: ResourceSslCertificate(fields),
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
    schema: RESOURCE_SCHEMAS['virtual-hosts'],
    isLoading,
    pageCount,
    pagination,
    navigateCallback,
    actions,
  }
}
