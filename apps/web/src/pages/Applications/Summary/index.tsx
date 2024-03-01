import React, { useMemo } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { CrudPathDefault } from 'src/components/ResourceSummaryTable/constants'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useApplications } from 'src/services/hooks/applications'
import int from 'src/utils/int'

interface ApplicationPageProps {
  projectId: string
  environmentId: string
}

function ApplicationSummary() {
  const { environmentId } = useParams<ApplicationPageProps>()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const { data, pageCount, isLoading } = useBreadcrumbState(
    useApplications({
      environmentId: int(environmentId),
      page: currentPage ?? undefined,
      options: {
        onSuccess: (data) => {
          setPageCount(data.pageCount)
        },
      },
    })
  )
  const tableData = useMemo(() => {
    const formatData = data.map((application) => {
      const { programming_language, framework } = application

      return {
        ...application,
        stack: `${programming_language}/${framework}`,
      }
    })

    return formatData || []
  }, [
    data,
  ])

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
        application: rowData,
      },
    })
  }

  return (
    <ResourceSummaryTable
      resourceType={SdkModels.ResourceType.Application}
      data={tableData}
      basePath={basePath}
      isLoading={isLoading}
      pagination={pagination}
      navigateCallback={navigateCallback}
      pageCount={pageCount}
    />
  )
}

export { ApplicationSummary }
