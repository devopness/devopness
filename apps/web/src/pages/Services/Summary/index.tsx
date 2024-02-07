import React, { useEffect, useMemo } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { CrudPathDefault } from 'src/components/ResourceSummaryTable/constants'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import useServices from 'src/services/hooks/services'
import int from 'src/utils/int'

interface ServiceSummaryParams {
  projectId: string
  environmentId: string
}

function ServicesSummary() {
  const { pagination, currentPage, setPageCount } = usePagination()
  const { environmentId } = useParams<ServiceSummaryParams>()
  const navigate = useNavigate()
  const { services, isLoading } = useBreadcrumbState(
    useServices(int(environmentId), currentPage)
  )
  const tableData = useMemo(
    () => services?.data || [],
    [
      services?.data,
    ]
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
        service: JSON.stringify(rowData),
      },
    })
  }

  useEffect(() => {
    if (services?.pageCount) {
      setPageCount(services?.pageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    services?.pageCount,
  ])

  return (
    <ResourceSummaryTable
      resourceType={SdkModels.ResourceType.Service}
      data={tableData}
      basePath={basePath}
      pageCount={currentPage}
      pagination={pagination}
      isLoading={isLoading}
      navigateCallback={navigateCallback}
    />
  )
}

export { ServicesSummary }
