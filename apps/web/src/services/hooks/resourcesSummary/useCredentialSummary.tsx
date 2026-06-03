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
  organizationId: number | string | undefined
}

export function useCredentialSummary({
  organizationId = undefined,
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
    organizationId,
    page: currentPage ?? 1,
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
    const resourceSummaryPath = `/@${organizationId}/credentials`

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
        connection_type:
          'provider_auth_type_human_readable' in fields
            ? fields.provider_auth_type_human_readable
            : undefined,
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
    organizationId,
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
