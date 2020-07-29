import React, { useEffect } from 'react'
import { navigate } from '@reach/router'
import find from 'lodash/find'

import empty_servers from 'assets/images/servers_module.svg'

import { useProjects } from 'app/redux/projects'
import { useServers } from 'app/redux/servers'

import { getColor } from 'app/helpers/theme'

import ListTable from 'app/components/core/ListTable'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import Button from '../../../components/Buttons'

import { ActionsContainer } from './styled'

const ServerSummary = () => {
  const { resetOpenedServer, openedServer, fetchServersByProjectId, servers } = useServers()

  useEffect(() => {
    fetchServersByProjectId()
  }, [])

  useEffect(() => {
    openedServer?.id && resetOpenedServer()
  }, [openedServer?.id])

  const { openedProject } = useProjects()
  const serversData = servers?.data || []

  const data = serversData.map(server => (
    {
      id: server.id,
      name: server.hostname,
      ip: server.ip_address,
      ssh: server.ssh_port,
    }
  ))

  const isSetupCompleted = (id) => {
    const server = find(serversData, server => server.id === id)
    return server.status !== 'completed'
  }

  const isSetupPending = (id) => {
    const server = find(serversData, server => server.id === id)
    return server.status !== 'pending'
  }

  const onConfigureClick = (id) => {
    navigate(`/projects/${openedProject.id}/servers/new/${id}/`)
  }

  const detailNavigation = (id) => {
    if (isSetupCompleted(id)) {
      onConfigureClick(id)
    } else if (isSetupPending(id)) {
      navigate(`${id}/`)
    }
  }

  const actions = (data) => (
    <ActionsContainer>
      <Button typeSize={'medium'} onClick={() => detailNavigation(data.row?.original?.id)}>
        Details
      </Button>
    </ActionsContainer>
  )

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: data =>
        <FirstCell
          color={getColor('server')}
          icon={'server'}
          value={data.value}
        />
    },
    {
      accessor: 'ip',
      Header: 'ip address'
    },
    {
      accessor: 'ssh',
      Header: 'SSH PORT'
    },
    {
      accessor: 'action',
      Header: '',
      Cell: data => actions(data)
    },
  ]

  return (
    <ListTable
      columns={columns}
      data={data}
      loading={!serversData.length}
      buttons
      color={getColor('server')}
      hoverColor={getColor('lightServer')}
      skeletonImage={empty_servers}
    />
  )
}

export default ServerSummary
