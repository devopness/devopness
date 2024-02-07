import React, { useEffect, useMemo } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { CrudPathDefault } from 'src/components/ResourceSummaryTable/constants'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import useSSHKeys from 'src/services/hooks/sshKeys'

type SshKeysSummaryParams = {
  projectId: string
  environmentId: string
}

function SSHKeysSummary() {
  const { pagination, currentPage, setPageCount } = usePagination()
  const { environmentId } = useParams<SshKeysSummaryParams>()
  const navigate = useNavigate()
  const { sshKeys, isLoading } = useBreadcrumbState(
    useSSHKeys(parseInt(environmentId), currentPage)
  )
  const tableData = useMemo(
    () => sshKeys?.data || [],
    [
      sshKeys?.data,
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
        sshKeys: JSON.stringify(rowData),
      },
    })
  }

  useEffect(() => {
    if (sshKeys?.pageCount) {
      setPageCount(sshKeys?.pageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    sshKeys?.pageCount,
  ])

  return (
    <ResourceSummaryTable
      resourceType={SdkModels.ResourceType.SshKey}
      data={tableData}
      basePath={basePath}
      pageCount={currentPage}
      pagination={pagination}
      isLoading={isLoading}
      navigateCallback={navigateCallback}
    />
  )
}

export { SSHKeysSummary }
