import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'

import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'

import TableWrapper from 'src/common/TableWrapper'

import loadingTableCells from 'src/assets/static/loadingTableCells'

import useServers from 'src/services/hooks/servers'

import useLocation from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import usePagination from 'src/hooks/usePagination'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'

import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { ActionsContainer } from './styled'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

const handleGetProviderIcon = (providerName) => {
  switch (providerName) {
    case 'self-hosted':
      return iconLoader('server', 12, getColor('secondary'))
    case 'aws':
      return iconLoader('aws', 14)
    case 'digitalocean':
      return iconLoader('digitalocean', 12)
  }
}

const ServerSummary = ({ projectId, environmentId }) => {
  const [tableData, setTableData] = useState([])
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()
  const { servers, isLoading } = useBreadcrumbState(
    useServers(environmentId, currentPage)
  )
  const [, setPersistedLocalStorage] = usePersistedLocalStorage(
    '@project_on_boarding',
    'false'
  )

  useEffect(() => {
    if (servers?.pageCount) {
      setPageCount(servers?.pageCount)
    }
  }, [servers?.pageCount])

  const detailNavigation = (serverId) => {
    const server = tableData.find((server) => server.id === serverId)

    if (server) {
      const pathToServerDetails = `/projects/${projectId}/environments/${environmentId}/servers/${serverId}`
      if (['completed', 'failed'].includes(server.status)) {
        navigate(`${pathToServerDetails}/`)
      } else {
        navigate(`${pathToServerDetails}/setup/`)
      }
    }
  }

  const handleMountTableData = (serverData) => {
    const formatServersData = serverData.map((server) => ({
      id: server.id,
      hostname: server.hostname,
      provider_name: server.provider_name,
      provider_name_human_readable: server.provider_name_human_readable,
      ip: server.ip_address,
      status: server.status,
    }))

    setTableData(formatServersData)
  }

  const columns = [
    {
      accessor: 'hostname',
      Header: 'Hostname',
      Cell: (data) => {
        return (
          <CellWrapper
            iconBackgroundColor={getColor('server')}
            icon="server"
            value={data.value}
          />
        )
      },
    },
    {
      accessor: 'provider_name_human_readable',
      Header: 'Provider',
      Cell: (data) => (
        <CellWrapper value={data.row.original.provider_name_human_readable}>
          {handleGetProviderIcon(data.row.original.provider_name)}
        </CellWrapper>
      ),
    },
    {
      accessor: 'ip',
      Header: 'ip address',
      Cell: (data) => {
        if (data.row.original.ip) {
          return (
            <CopyToClipboard index={`command${data.row.index}`}>
              {data.row.original.ip}
            </CopyToClipboard>
          )
        }
        return '—'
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
  }, [servers?.data])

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
