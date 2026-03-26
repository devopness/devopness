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
import { useSshKeys } from 'src/services/hooks/sshKeys/sshKeyList'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'

interface UseSshKeySummaryProps {
  projectId: number
  environmentId: number
}

export function useSshKeySummary({
  projectId,
  environmentId,
}: UseSshKeySummaryProps): ResourceSummaryTableProps {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: rawData,
    isLoading,
    pageCount,
  } = useSshKeys({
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
        resourceType: 'ssh-keys',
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
        fingerprint: resourceSummaryToDetails('fingerprint', fields as any),
        last_action_status: ResourceLastActionStatus(fields),
        detailsPageUrl,
      }
    })
  }, [
    rawData,
    pathname,
  ])

  const navigateCallback: NavigateCallbackProps = (action, row) => {
    const resourceSummaryPath = `/projects/${projectId}/environments/${environmentId}/ssh-keys`

    if (action === 'deploy') {
      navigate({
        to: `${resourceSummaryPath}/${row.id}/deploy` as any,
        state: {
          [formatResourceTypePluralToSingular('ssh-keys')]: JSON.stringify(
            rawData.find((fields) => getResourceId(fields) === row.id)
          ),
        } as any,
      })
    }
  }

  return {
    data,
    schema: RESOURCE_SCHEMAS['ssh-keys'],
    isLoading,
    pageCount,
    pagination,
    navigateCallback,
    actions: {
      deploy: true,
    },
  }
}
