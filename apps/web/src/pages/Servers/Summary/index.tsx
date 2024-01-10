import React, { useEffect, useState } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import PropTypes from 'prop-types'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import { EMPTY_CONTENT } from 'src/constants/content'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type { IconType } from 'src/helpers/iconLoader';
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import useServers from 'src/services/hooks/servers'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

const handleGetProviderIcon = (providerName: IconType) => {
  switch (providerName) {
    case 'self-hosted':
      return iconLoader(providerName, 12, getColor('secondary'))
    default:
      return iconLoader(providerName)
  }
}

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
type ServerSummaryProps = {
  projectId: string
  environmentId: string
}
function ServerSummary({ projectId, environmentId }: ServerSummaryProps) {
  const [
    tableData,
    setTableData,
  ] = useState<ServerData[]>([])
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()
  const { servers, isLoading } = useBreadcrumbState(
    useServers(int(environmentId), currentPage)
  )
  const [
    ,
    setPersistedLocalStorage,
  ] = usePersistedLocalStorage('@project_on_boarding', 'false')

  useEffect(() => {
    if (servers?.pageCount) {
      setPageCount(servers?.pageCount)
    }
  }, [
    servers?.pageCount,
  ])

  const detailNavigation = (serverId: number) => {
    const server = tableData?.find((server) => server.id === serverId)

    if (server) {
      const pathToServerDetails = `/projects/${projectId}/environments/${environmentId}/servers/${serverId}`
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
        navigate(`${pathToServerDetails}/setup/`)
      } else {
        navigate(`${pathToServerDetails}/`)
      }
    }
  }

  const handleMountTableData = (serverData: ServerData[]) => {
    const formatServersData = serverData.map((server) => ({
      id: server.id,
      hostname: server.hostname,
      provider_name: server.provider_name,
      provider_name_human_readable: server.provider_name_human_readable,
      ip_address: server.ip_address,
      status: server.status,
    }))

    setTableData(formatServersData)
  }

  const columns: Column<ServerData>[] = [
    {
      accessor: 'hostname',
      Header: 'Hostname',
      Cell: (data) => (
        <CellWrapper
          iconBackgroundColor={getColor('tailwind.blue.500')}
          icon="server"
          value={data.value}
        />
      ),
    },
    {
      accessor: 'provider_name_human_readable',
      Header: 'Provider',
      Cell: (data) => (
        <CellWrapper value={data.row.original.provider_name_human_readable}>
          {handleGetProviderIcon(data.row.original.provider_name as IconType)}
        </CellWrapper>
      ),
    },
    {
      accessor: 'ip_address',
      Header: 'ip address',
      Cell: (data) => {
        if (data.row.original.ip_address) {
          return (
            <CopyToClipboard index={`command${data.row.index}`}>
              {data.row.original.ip_address}
            </CopyToClipboard>
          )
        }
        return EMPTY_CONTENT
      },
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data) => (
        <ActionsContainer>
          <Button
            type="button"
            typeSize="medium"
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => detailNavigation(data.row.original.id)}
          >
            Details
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    if (Array.isArray(servers?.data)) {
      handleMountTableData(servers?.data)
    }
    setPersistedLocalStorage('false')
  }, [
    servers?.data,
  ])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.servers}
      isEmpty={!tableData?.length}
      paginationData={{
        pageCount: servers?.pageCount || 0,
        paginationProps: pagination,
      }}
      emptyData={{
        image: EMPTY_SERVERS,
      }}
    >
      <Table
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightServer')}
      />
    </TableWrapper>
  )
}

ServerSummary.propTypes = {
  projectId: PropTypes.string,
  environmentId: PropTypes.string,
}

export default ServerSummary
