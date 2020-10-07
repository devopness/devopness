import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'

import { useServers } from 'app/redux/servers'

import ViewDetails from '../../../components/ViewDetails'

const Server = () => {
  const [serverData, setServerData] = useState([])
  const { serverId } = useParams()

  const { openedServer, fetchServerById, resetOpenedServer } = useServers()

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

  useEffect(() => {
    if (openedServer.id) {
      formatDetailsToComponent(openedServer)
    }

    return () => {
      setServerData([])
    }
  }, [openedServer.id])

  useEffect(() => {
    resetOpenedServer()
    fetchServerById(serverId)

    return () => {
      setServerData([])
    }
  }, [])

  return (<ViewDetails data={serverData} />)
}

export default Server
