import React from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { CrudPathDefault } from 'src/components/ResourceSummaryTable/constants'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useSshKeys } from 'src/services/hooks/sshKeys'
import int from 'src/utils/int'

type SshKeysSummaryParams = {
  projectId: string
  environmentId: string
}

function SSHKeysSummary() {
  const { pagination, currentPage, setPageCount } = usePagination()
  const { environmentId } = useParams<SshKeysSummaryParams>()
  const navigate = useNavigate()
  const {
    data: tableData,
    pageCount,
    isLoading,
  } = useBreadcrumbState(
    useSshKeys({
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
        'ssh-key': JSON.stringify(rowData),
      },
    })
  }

  return (
    <ResourceSummaryTable
      resourceType={SdkModels.ResourceType.SshKey}
      data={tableData}
      basePath={basePath}
      pageCount={pageCount}
      pagination={pagination}
      isLoading={isLoading}
      navigateCallback={navigateCallback}
    />
  )
}

export { SSHKeysSummary }
