import React, { useEffect, useState } from 'react'
import { useParams, navigate } from '@reach/router'

import { useServers } from '../../../redux/servers'

import ViewDetails from '../../../components/ViewDetails'

const Server = () => {
  const [serverData, setServerData] = useState([])
  const { projectId, serverId } = useParams()

  const {
    openedServer,
    fetchServerById,
    resetOpenedServerData
  } = useServers()

  const formatDetailsToComponent = (server) => {
    const detailsToComponent = [
      {
        category: 'Server',
        items: [
          { label: 'Name', value: server.hostname, type: 'text' },
          { label: 'IP', value: server.ip_address, type: 'text' },
          { label: 'Port', value: server.ssh_port, type: 'text' },
          { label: 'Configuration status', value: server.status, type: 'text' }
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Last updated', value: server.updated_at, type: 'date' },
          { label: 'Created at', value: server.created_at, type: 'date' },
          { label: 'Created by', value: server.created_by_user?.name, type: 'text' },
        ]
      },
    ]

    setServerData(detailsToComponent)
  }

  const detailNavigation = (server) => {
    if (['completed', 'failed'].includes(server?.status)) {
      navigate(`/projects/${projectId}/servers/${server?.id}/`)
    } else {
      navigate(`/projects/${projectId}/servers/${server?.id}/setup/`)
    }
  }

  useEffect(() => {
    if (openedServer.data?.id) {
      detailNavigation(openedServer.data)
      formatDetailsToComponent(openedServer.data)
    }

    return () => {
      setServerData([])
    }
  }, [openedServer.data])

  useEffect(() => {
    fetchServerById(serverId)

    return () => {
      resetOpenedServerData()
      setServerData([])
    }
  }, [])

  return (<ViewDetails data={serverData} />)
}

export default Server
