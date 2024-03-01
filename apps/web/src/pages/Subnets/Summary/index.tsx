import React from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { CrudPathDefault } from 'src/components/ResourceSummaryTable/constants'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import usePagination from 'src/hooks/usePagination'
import { useSubnets } from 'src/services/hooks/subnet/subnetList'
import int from 'src/utils/int'

type SubnetSummaryParams = {
  environmentId: string
  projectId: string
  networkId: string
}

function SubnetSummary() {
  const { pagination, currentPage, setPageCount } = usePagination()
  const { networkId } = useParams<SubnetSummaryParams>()
  const navigate = useNavigate()
  const {
    data: tableData,
    pageCount,
    isLoading,
  } = useSubnets({
    networkId: int(networkId),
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
        subnet: JSON.stringify(rowData),
      },
    })
  }

  return (
    <ResourceSummaryTable
      resourceType={SdkModels.ResourceType.Subnet}
      basePath={basePath}
      data={tableData}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      navigateCallback={navigateCallback}
    />
  )
}

export { SubnetSummary }
