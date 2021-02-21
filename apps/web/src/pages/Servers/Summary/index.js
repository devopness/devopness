import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'

import Table from '../../../components/Table'
import CellWrapper from '../../../components/Table/CellWrapper'
import Button from '../../../components/Button'

import { useProjects } from 'app/redux/projects'
import { useServers } from '../../../redux/servers'

import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from '../../../helpers/assets'
import { ActionsContainer } from './styled'

const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')

const ServerSummary = () => {
  const [loadData, setLoadData] = useState(true)
  const [tableData, setTableData] = useState([])

  const {
    openedServer,
    fetchServersByProjectId,
    servers,
    resetOpenedServerData,
    resetServersData,
  } = useServers()
  const { openedProject } = useProjects()

  const detailNavigation = (id) => {
    const server = tableData.find(server => (server.id === id))
    if (['completed', 'failed'].includes(server?.status)) {
      navigate(`/projects/${openedProject.data?.id}/servers/${id}/`)
    } else {
      navigate(`/projects/${openedProject.data?.id}/servers/${id}/setup/`)
    }
  }

  const handleTableData = () => {
    const formatServersData = servers.data?.map(server => (
      {
        id: server.id,
        name: server.hostname,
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
            icon={'server'}
            value={data.value}
          />
        )
      }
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
            typeSize={'medium'}
            onClick={() => detailNavigation(data.row?.original?.id)}
          >
            Details
          </Button>
        </ActionsContainer>
      )
    },
  ]

  useEffect(() => {
    openedServer.data?.id && resetOpenedServerData()
    return () => {
      resetOpenedServerData()
    }
  }, [openedServer.data])

  useEffect(() => {
    if (!servers.loading) {
      handleTableData()
      setLoadData(false)
    }
  }, [servers.loading])

  useEffect(() => {
    fetchServersByProjectId()
    setLoadData(true)
    return () => {
      resetServersData()
    }
  }, [])

  return (
    <Table
      columns={columns}
      data={tableData}
      hoverColor={getColor('lightServer')}
      skeletonImage={EMPTY_SERVERS}
      loading={loadData}
      buttonLoadingEffect
    />
  )
}

export default ServerSummary
