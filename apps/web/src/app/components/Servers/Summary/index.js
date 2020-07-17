import React, { useEffect } from 'react'
import { navigate } from '@reach/router'
import find from 'lodash/find'

import ListTable from 'app/components/core/ListTable'
import { useProjects } from 'app/redux/projects'
import { useServers } from 'app/redux/servers'
import { getColor } from 'app/helpers/theme'
import { ActionsContainer } from './styled'
import Button from '../../../../components/Buttons'
import FirstCell from 'app/components/core/ListTable/FirstCell'

const ServerSummary = () => {
  const { resetOpenedServer, openedServer, fetchServersByProjectId } = useServers()

  useEffect(() => {
    fetchServersByProjectId()
  }, [])

  useEffect(() => {
    openedServer?.id && resetOpenedServer()
  }, [openedServer?.id])

  const { servers } = useServers()
  const { openedProject } = useProjects()
  const serversData = servers && servers.data && servers.data.length > 0 && servers.data

  const data = serversData
    ? serversData.map(server => (
      {
        id: server.id,
        name: server.hostname,
        ip: server.ip_address,
        ssh: server.ssh_port,
      }
    ))
    : []

  const isSetupCompleted = (id) => {
    const server = find(serversData, server => server.id === id)
    return server.status !== 'completed'
  }

  const onConfigureClick = (id) => {
    navigate(`/projects/${openedProject.id}/servers/new/${id}/`)
  }

  const detailNavigation = (id) => {
    if (isSetupCompleted(id)) {
      onConfigureClick(id)
    }
  }

  const actions = (data) => (
    <ActionsContainer>
      <Button typeSize={'medium'} onClick={() => detailNavigation(data.row && data.row.original && data.row.original.id)}>
        Configure
      </Button>
    </ActionsContainer>
  )

  const columns = [
    { accessor: 'name', Header: 'Name', Cell: data => <FirstCell color={getColor('server')} icon={'selfHosted'} value={data.value} /> },
    { accessor: 'ip', Header: 'ip address' },
    { accessor: 'ssh', Header: 'SSH PORT' },
    { accessor: 'action', Header: '', Cell: data => actions(data) },
  ]

  return (
    <>
      <ListTable
        columns={columns}
        data={data}
        loading={!serversData}
        buttons
        color={getColor('server')}
        hoverColor={getColor('lightServer')}
        tableModule='servers'
      />
    </>
  )
}

export default ServerSummary
