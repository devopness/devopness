import { useMemo } from 'react'
import { Button } from '@devopness/ui-react'
import { useLocation, useNavigate } from '@tanstack/react-router'
import { ActionsContainer } from 'src/components/Resources/ResourceDataCard/styled'
import {
  getResourceId,
  ResourceName,
  ResourceProvider,
} from 'src/components/ResourcesSummary/utils'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import { useCredentials } from 'src/services/hooks/credentials/credentialList'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'

import { useResourceActions } from './useResourceActions'

interface UseCredentialSummaryProps {
  projectId: number
  environmentId: number
}

export function useCredentialSummary({
  projectId,
  environmentId,
}: UseCredentialSummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const actionsMetadata = useResourceActions('credentials')

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useCredentials({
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
    const resourceSummaryPath = `/projects/${projectId}/environments/${environmentId}/credentials`

    // Map actions to their respective routes
    const actionPathMapper: Record<string, string> = {
      'get-status': `${resourceSummaryPath}/${rowData.id}/get-status`,
      remove: `${resourceSummaryPath}/${rowData.id}/remove`,
    }

    const targetPath = actionPathMapper[action]

    if (targetPath) {
      navigate({
        to: targetPath as any,
        state: {
          [formatResourceTypePluralToSingular('credentials')]: JSON.stringify(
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
        resourceType: 'credentials',
        name: plainResourceName,
        detailsPageUrl,
      })

      return {
        ...fields,
        id: resourceId,
        name,
        namePlain: plainResourceName,
        cardHeaderLabel: 'NAME',
        provider_name_human_readable: ResourceProvider(fields),
        actions: (
          <ActionsContainer>
            <Button
              type="button"
              typeSize="medium"
              noMargin
              onClick={() => navigateCallback('get-status', fields)}
              disabled={fields.id === 0}
            >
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
    projectId,
    environmentId,
    actionsMetadata,
  ])

  return {
    data,
    schema: RESOURCE_SCHEMAS.credentials,
    isLoading,
    pageCount,
    pagination,
    navigateCallback,
    actions: actionsMetadata,
  }
}
