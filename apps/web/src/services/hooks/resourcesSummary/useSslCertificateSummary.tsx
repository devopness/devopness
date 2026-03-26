import { useMemo } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  getResourceId,
  getResourceProjectId,
  ResourceLastActionStatus,
  ResourceName,
  resourceSummaryToDetails,
} from 'src/components/ResourcesSummary/utils'
import type {
  NavigateCallbackProps,
  ResourceSummaryTableProps,
} from 'src/components/ResourceSummaryTable/types'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import { useSslCertificates } from 'src/services/hooks/sslCertificates/sslCertificateList'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'

interface UseSslCertificateSummaryProps {
  projectId: number
  environmentId: number
}

export function useSslCertificateSummary({
  projectId,
  environmentId,
}: UseSslCertificateSummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useSslCertificates({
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
      'ssl-certificates',
    ])

    if (action === 'deploy') {
      navigate({
        to: joinPaths([
          resourceSummaryPath,
          String(row.id) as ':resourceId',
          'deploy',
        ]) as any,
        state: {
          [formatResourceTypePluralToSingular('ssl-certificates')]:
            JSON.stringify(
              rawData.find((fields) => getResourceId(fields) === row.id)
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
        resourceType: 'ssl-certificates',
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
        issuer_human_readable: resourceSummaryToDetails(
          'issuer_human_readable',
          fields
        ),
        active: resourceSummaryToDetails('active', fields),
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
    schema: RESOURCE_SCHEMAS['ssl-certificates'],
    isLoading,
    pageCount,
    pagination,
    navigateCallback,
    actions: { deploy: true },
  }
}
