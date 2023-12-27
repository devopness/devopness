import React, { useEffect, useState } from 'react'

import { capitalize } from 'lodash'
import PropTypes from 'prop-types'

import CopyToClipboard from 'src/components/CopyToClipboard'
import ViewDetails from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { EMPTY_CONTENT } from 'src/constants/content'
import { IconLoader } from 'src/helpers/iconLoader'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePersistedLocalStorage from 'src/hooks/usePersistedLocalStorage'
import useServer from 'src/services/hooks/server'

function Server({ projectId, environmentId, serverId }) {
  const [
    serverDetails,
    setServerDetails,
  ] = useState([])
  const { server, isLoading } = useBreadcrumbState(useServer(serverId))
  const { navigate } = useLocation()
  const [
    ,
    setPersistedProjectOnboarding,
  ] = usePersistedLocalStorage('@project_on_boarding', 'false')

  const formatDetailsToComponent = (server) => {
    const osInfos = server?.os_version_code?.split('_')
    const osName = osInfos && osInfos[0]
    const osVersionMajor = osInfos && osInfos[1]
    const osVersionMinor = osInfos && osInfos[2]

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
          {
            label: 'OS',
            value: osInfos && (
              <IconLoader
                accessorName={osName}
                text={capitalize(osName)}
              />
            ),
            type: 'text',
          },
          {
            label: 'OS version',
            value: osInfos && `${osVersionMajor}.${osVersionMinor}`,
            type: 'text',
          },
          {
            label: 'IP',
            value: server.ip_address ? (
              <CopyToClipboard>{server.ip_address}</CopyToClipboard>
            ) : (
              EMPTY_CONTENT
            ),
            type: 'text',
          },
          { label: 'Port', value: server.ssh_port, type: 'text' },
          {
            label: 'Max parallel actions',
            value: server.max_parallel_actions,
            type: 'text',
          },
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
      }
    }
  }

  useEffect(() => {
    if (server?.data) {
      detailNavigation(server?.data)
      formatDetailsToComponent(server?.data)
    }
    setPersistedProjectOnboarding('false')
  }, [
    server?.data,
  ])

  return isLoading ? <Loading /> : <ViewDetails data={serverDetails} />
}

Server.propTypes = {
  projectId: PropTypes.string,
  environmentId: PropTypes.string,
  serverId: PropTypes.string,
}

export default Server
