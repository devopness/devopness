import React, { useEffect, useMemo, useState } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { CrudPathDefault } from 'src/components/ResourceSummaryTable/constants'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import useServers from 'src/services/hooks/servers'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

// Alias type to pick only the fields that is needed to mount the Summary table
type ServerData = Pick<
  SdkModels.ServerRelation,
  | 'id'
  | 'hostname'
  | 'ip_address'
  | 'provider_name'
  | 'provider_name_human_readable'
  | 'status'
> & {
  actions?: any
}
type ServerSummaryParams = {
  projectId: string
  environmentId: string
}

const handleMountTableData = (serverData: ServerData[] | undefined) => {
  if (!isDefined(serverData)) return []

  const formatServersData = serverData.map((server) => ({
    id: server.id,
    hostname: server.hostname,
    provider_name: server.provider_name,
    provider_name_human_readable: server.provider_name_human_readable,
    ip_address: server.ip_address,
    status: server.status,
  }))
  return formatServersData
}

function ServerSummary() {
  const { environmentId } = useParams<ServerSummaryParams>()
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const { servers, isLoading } = useBreadcrumbState(
    useServers(int(environmentId), currentPage)
  )
  const [
    ,
    setPersistedLocalStorage,
  ] = usePersistedLocalStorage('@project_on_boarding', 'false')
  const tableData = useMemo(
    () => handleMountTableData(servers?.data),
    [
      servers?.data,
    ]
  )

  const basePath = location.pathname
  const detailUrl = (serverId: number) => {
    const server = tableData?.find((server) => server.id === serverId)

    if (server) {
      const pathToServerDetails = path.join(basePath, String(serverId))
      const serverFinishedProcess = [
        'running',
        'stopped',
        'restarting',
        'deleted',
        'completed',
        'failed',
      ].includes(server.status)
      const isSelfHosted = server.provider_name === 'self-hosted'

      if (isSelfHosted && !serverFinishedProcess) {
        return path.join(pathToServerDetails, 'setup')
      } else {
        return pathToServerDetails
      }
    }
    return basePath
  }
  const navigateCallback: NavigateCallbackProps = (action, rowData) => {
    const detailsPath = detailUrl(Number(rowData.id))
    const actionPathMapper: Record<typeof action, string> = {
      details: detailsPath,
      deploy: path.join(detailsPath, CrudPathDefault.deploy),
      manage: path.join(basePath, CrudPathDefault.manage),
      remove: path.join(basePath, String(rowData.id), CrudPathDefault.remove),
    }
    navigate(actionPathMapper[action], {
      state: {
        server: JSON.stringify(rowData),
      },
    })
  }

  useEffect(() => {
    setPersistedLocalStorage('false')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    servers?.data,
  ])

  useEffect(() => {
    if (servers?.pageCount) {
      setPageCount(servers?.pageCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    servers?.pageCount,
  ])

  return (
    <ResourceSummaryTable
      resourceType={SdkModels.ResourceType.Server}
      data={tableData}
      basePath={basePath}
      navigateCallback={navigateCallback}
      pageCount={currentPage}
      isLoading={isLoading}
      pagination={pagination}
    />
  )
}

export { ServerSummary }
