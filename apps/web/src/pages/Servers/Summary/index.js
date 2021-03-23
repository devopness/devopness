import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import PropTypes from 'prop-types'

import Table from '../../../components/Table'
import CellWrapper from '../../../components/Table/CellWrapper'
import Button from '../../../components/Button'

import { useServers } from 'src/redux/servers'

import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from '../../../helpers/assets'
import { ActionsContainer } from './styled'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

const ServerSummary = ({ projectId, environmentId }) => {
  const [tableData, setTableData] = useState([])

  const { servers } = useServers()

  const detailNavigation = (serverId) => {
    const server = tableData.find(server => (server.id === serverId))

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
    const formatServersData = serverData.map(server => (
      {
        id: server.id,
        name: server.name,
        ip: server.ip_address,
        ssh: server.ssh_port,
        status: server.status,
      }
    ))

    setTableData(formatServersData)
  }

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: data => {
        return (
          <CellWrapper
            iconBackgroundColor={getColor('server')}
            icon='server'
            value={data.value}
          />
        )
      },
    },
    { accessor: 'ip', Header: 'ip address' },
    { accessor: 'ssh', Header: 'SSH PORT' },
    {
      accessor: 'actions',
      Header: '',
      Cell: data => (
        <ActionsContainer>
          <Button
            type='button'
            typeSize='medium'
            onClick={() => detailNavigation(data.row.original.id)}
          >
            Details
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    if (Array.isArray(servers.data)) {
      handleMountTableData(servers.data)
    }
  }, [servers.data])

  return (
    <Table
      columns={columns}
      data={tableData}
      hoverColor={getColor('lightServer')}
      loading={servers.loading}
      skeletonImage={EMPTY_SERVERS}
      buttonLoadingEffect
    />
  )
}

ServerSummary.propTypes = {
  projectId: PropTypes.string,
  environmentId: PropTypes.string,
}

export default ServerSummary
