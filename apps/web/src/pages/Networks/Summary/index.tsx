import React from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { CrudPathDefault } from 'src/components/ResourceSummaryTable/constants'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import usePagination from 'src/hooks/usePagination'
import { useNetworks } from 'src/services/hooks/network/networkList'
import int from 'src/utils/int'

interface NetworkSummaryParams {
  environmentId: string
  projectId: string
}

function NetworkSummary() {
  const { pagination, currentPage, setPageCount } = usePagination()
  const { environmentId } = useParams<NetworkSummaryParams>()
  const navigate = useNavigate()
  const {
    data: tableData,
    pageCount,
    isLoading,
  } = useNetworks({
    environmentId: int(environmentId),
    page: currentPage ?? undefined,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })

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
        network: JSON.stringify(rowData),
      },
    })
  }

  return (
    <ResourceSummaryTable
      resourceType={SdkModels.ResourceType.Network}
      data={tableData}
      basePath={basePath}
      pageCount={pageCount}
      pagination={pagination}
      isLoading={isLoading}
      navigateCallback={navigateCallback}
    />
  )
}

export { NetworkSummary }
