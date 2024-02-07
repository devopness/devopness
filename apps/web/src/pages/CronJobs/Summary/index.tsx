import React, { useEffect, useMemo } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { CrudPathDefault } from 'src/components/ResourceSummaryTable/constants'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import useCronJobs from 'src/services/hooks/cronJobs'
import int from 'src/utils/int'

interface CronJobSummaryParams {
  projectId: string
  environmentId: string
}

function CronJobsSummary() {
  const { pagination, currentPage, setPageCount } = usePagination()
  const { environmentId } = useParams<CronJobSummaryParams>()
  const navigate = useNavigate()
  const { cronJobs, isLoading } = useBreadcrumbState(
    useCronJobs(int(environmentId), currentPage)
  )
  const tableData = useMemo(
    () => cronJobs?.data || [],
    [
      cronJobs?.data,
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
        cronJobs: JSON.stringify(rowData),
      },
    })
  }

  useEffect(() => {
    if (cronJobs?.pageCount) {
      setPageCount(cronJobs?.pageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    cronJobs?.pageCount,
  ])

  return (
    <ResourceSummaryTable
      resourceType={SdkModels.ResourceType.Cronjob}
      data={tableData}
      basePath={basePath}
      pageCount={currentPage}
      pagination={pagination}
      isLoading={isLoading}
      navigateCallback={navigateCallback}
    />
  )
}

export { CronJobsSummary }
