import { useMemo } from 'react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import {
  EnvironmentTypeHumanReadable,
  getResourceId,
  getResourceProjectId,
  ResourceCreatedByUser,
  ResourceCurrentVersion,
  ResourceLastActionStatus,
  ResourceName,
  ResourceOrganization,
  ResourceRepository,
  ResourceStack,
  ResourceStatus,
} from 'src/components/ResourcesSummary/utils'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import { useApplications } from 'src/services/hooks/applications/applicationList'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
import { formatDateTime } from 'src/utils/timeFormatters'

interface UseApplicationSummaryProps {
  projectId: number
  environmentId: number
}

export function useApplicationSummary({
  projectId,
  environmentId,
}: UseApplicationSummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useApplications({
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
        resourceType: 'applications',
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
        hostname: name,
        stack: ResourceStack(fields),
        current_version: ResourceCurrentVersion(fields),
        repository: ResourceRepository(fields),
        status: ResourceStatus(fields),
        last_action_status: ResourceLastActionStatus(fields),
        active: ResourceStatus(fields),
        type: EnvironmentTypeHumanReadable(fields),
        created_by_user: ResourceCreatedByUser(fields),
        organization: ResourceOrganization(fields),
        project_name: (fields as any).project?.name,
        organization_name: (fields as any).organization?.name,
        created_at: formatDateTime(fields.created_at),
        updated_at: formatDateTime(fields.updated_at),
        detailsPageUrl,
      }
    })
  }, [
    rawData,
    pathname,
    projectId,
    environmentId,
    navigate,
  ])

  const navigateCallback: ResourceSummaryTableProps['navigateCallback'] = (
    action,
    rowData
  ) => {
    const resourceSummaryPath = `/projects/${projectId}/environments/${environmentId}/applications`

    if (action === 'deploy' || action === 'remove') {
      navigate({
        to: `${resourceSummaryPath}/${rowData.id}/${action}` as any,
        state: {
          [formatResourceTypePluralToSingular('applications')]: JSON.stringify(
            rawData.find((fields) => getResourceId(fields) === rowData.id)
          ),
        } as any,
      })
    }
  }

  return {
    data,
    schema: RESOURCE_SCHEMAS.applications,
    isLoading,
    pageCount,
    pagination,
    navigateCallback,
    actions: { deploy: true },
  }
}
