import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'

import { useServers } from 'src/redux/servers'

import useLocation from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'

import ViewDetails from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'

const Server = ({ projectId, environmentId, serverId }) => {
  const [serverDetails, setServerDetails] = useState([])
  const { openedServer } = useServers()
  const { navigate } = useLocation()
  const [, setPersistedProjectOnboarding] = usePersistedLocalStorage(
    '@project_on_boarding',
    'false'
  )

  const formatDetailsToComponent = (server) => {
    const detailsToComponent = [
      {
        category: 'Server',
        items: [
          { label: 'Hostname', value: server.hostname, type: 'text' },
          {
            label: 'Provider',
            value: server.provider_name_human_readable,
            type: 'text',
          },
          { label: 'IP', value: server.ip_address, type: 'text' },
          { label: 'Port', value: server.ssh_port, type: 'text' },
          { label: 'Configuration status', value: server.status, type: 'text' },
        ],
      },
      {
        category: 'Details',
        items: [
          { label: 'Last updated', value: server.updated_at, type: 'date' },
          { label: 'Created at', value: server.created_at, type: 'date' },
          {
            label: 'Created by',
            value: server.created_by_user?.name,
            type: 'text',
          },
        ],
      },
    ]

    setServerDetails(detailsToComponent)
  }

  const detailNavigation = (server) => {
    if (server) {
      const pathToServerDetails = `/projects/${projectId}/environments/${environmentId}/servers/${serverId}`
      const serverFinishedProccess = ['completed', 'failed'].includes(
        server.status
      )

      if (!serverFinishedProccess) {
        navigate(`${pathToServerDetails}/setup/`)
      }
    }
  }

  useEffect(() => {
    if (openedServer.data !== null) {
      detailNavigation(openedServer.data)
      formatDetailsToComponent(openedServer.data)
    }
    setPersistedProjectOnboarding('false')
  }, [openedServer.data])

  return (
    <>
      {openedServer.loading && <Loading />}
      {!openedServer.loading && <ViewDetails data={serverDetails} />}
    </>
  )
}

Server.propTypes = {
  projectId: PropTypes.string,
  environmentId: PropTypes.string,
  serverId: PropTypes.string,
}

export default Server
