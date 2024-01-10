import React, { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { capitalize } from 'lodash'

import CopyToClipboard from 'src/components/CopyToClipboard'
import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { EMPTY_CONTENT } from 'src/constants/content'
import type { IconType } from 'src/helpers/iconLoader'
import { IconLoader } from 'src/helpers/iconLoader'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import useServer from 'src/services/hooks/server'
import int from 'src/utils/int'

type ServerData = SdkModels.Server
type ServerDetailsProps = {
  projectId: string
  environmentId: string
  serverId: string
}
function Server({ projectId, environmentId, serverId }: ServerDetailsProps) {
  const { server, isLoading } = useBreadcrumbState(useServer(int(serverId)))
  const { navigate } = useLocation()

  const formatDetailsToComponent = (server: ServerData | undefined) => {
    if (!server) return []

    const osInfos = server.os_version_code?.split('_')
    const osName = osInfos && osInfos[0]
    const osVersionMajor = osInfos && osInfos[1]
    const osVersionMinor = osInfos && osInfos[2]

    const detailsToComponent: Details[] = [
      {
        category: 'Server',
        items: [
          {
            label: 'Hostname',
            value: server.hostname,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Provider',
            value: server.provider_name_human_readable,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'OS',
            value: osInfos && (
              <IconLoader
                accessorName={osName as IconType}
                text={capitalize(osName)}
              />
            ),
            type: DetailsItemTypes.Text,
          },
          {
            label: 'OS version',
            value: osInfos && `${osVersionMajor}.${osVersionMinor}`,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'IP',
            value: server.ip_address ? (
              <CopyToClipboard index="ip">{server.ip_address}</CopyToClipboard>
            ) : (
              EMPTY_CONTENT
            ),
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Port',
            value: server.ssh_port,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Max parallel actions',
            value: server.max_parallel_actions,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Configuration status',
            value: server.status,
            type: DetailsItemTypes.Text,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Last updated',
            value: server.updated_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created at',
            value: server.created_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created by',
            value: server.created_by_user?.name,
            type: DetailsItemTypes.Date,
          },
        ],
      },
    ]

    return detailsToComponent
  }

  const detailNavigation = (server: ServerData) => {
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
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    server?.data,
  ])

  if (isLoading) return <Loading />

  return <ViewDetails data={formatDetailsToComponent(server?.data)} />
}

export default Server
