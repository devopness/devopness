import React from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { CrudPathDefault } from 'src/components/ResourceSummaryTable/constants'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useNetworkRules } from 'src/services/hooks/networkRules'
import int from 'src/utils/int'

type NetworkRuleSummaryParams = {
  projectId: string
  environmentId: string
}

function NetworkRulesSummary() {
  const { pagination, currentPage, setPageCount } = usePagination()
  const { environmentId } = useParams<NetworkRuleSummaryParams>()
  const navigate = useNavigate()
  const {
    data: tableData,
    pageCount,
    isLoading,
  } = useBreadcrumbState(
    useNetworkRules({
      environmentId: int(environmentId),
      page: currentPage ?? undefined,
      options: {
        onSuccess: ({ pageCount }) => {
          setPageCount(pageCount)
        },
      },
    })
  )

  const basePath = location.pathname
  const navigateCallback: NavigateCallbackProps = (action, rowData) => {
    const detailsPath = path.join(basePath, String(rowData.id))
    const actionPathMapper: Record<typeof action, string> = {
      details: detailsPath,
      deploy: path.join(detailsPath, CrudPathDefault.deploy),
      manage: path.join(detailsPath, CrudPathDefault.manage),
      remove: path.join(detailsPath, CrudPathDefault.remove),
    }
    navigate(actionPathMapper[action], {
      state: {
        networkRules: JSON.stringify(rowData),
      },
    })
  }

  return (
    <ResourceSummaryTable
      resourceType={SdkModels.ResourceType.NetworkRule}
      data={tableData}
      basePath={basePath}
      pageCount={pageCount}
      pagination={pagination}
      isLoading={isLoading}
      navigateCallback={navigateCallback}
    />
  )
}

export { NetworkRulesSummary }
