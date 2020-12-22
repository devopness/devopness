import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'

import empty_servers from 'assets/images/servers_module.svg'

import { useProjects } from 'app/redux/projects'
import { useServers } from '../../../redux/servers'

import { getColor } from 'app/helpers/theme'

import ListTable from 'app/components/core/ListTable'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import Button from '../../../components/Button'

import { ActionsContainer } from './styled'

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

  const actions = (data) => (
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
      Cell: data => <FirstCell color={getColor('server')} icon={'server'} value={data.value} />
    },
    { accessor: 'ip', Header: 'ip address' },
    { accessor: 'ssh', Header: 'SSH PORT' },
    { accessor: 'action', Header: '', Cell: data => actions(data) },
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
    <>
      <ListTable
        columns={columns}
        data={tableData}
        loading={loadData}
        buttons
        color={getColor('server')}
        hoverColor={getColor('lightServer')}
        skeletonImage={empty_servers}
      />
    </>
  )
}

export default ServerSummary
