import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { useDaemons } from 'src/app/redux/daemons'
import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'

interface Daemon extends SdkModels.Daemon {
  created_by_user: {
    name: string
    email: string
  }
}

const DaemonDetails = () => {
  const [
    daemonDetails,
    setDaemonDetails,
  ] = useState<Details[]>([])

  const { openedDaemon } = useDaemons()

  const formatDetailsToComponent = (daemon: Daemon) => {
    const detailsToComponent: Details[] = [
      {
        category: 'Daemon',
        items: [
          { label: 'Name', value: daemon.name, type: DetailsItemTypes.Text },
          {
            label: 'Command',
            value: daemon.command,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Run as user',
            value: daemon.run_as_user,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Working Directory',
            value: daemon.working_directory,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Process to keep',
            value: daemon.process_count,
            type: DetailsItemTypes.Text,
          },
          {
            label: 'Required By',
            value: daemon.application?.name || '—',
            type: daemon.application?.name
              ? DetailsItemTypes.Url
              : DetailsItemTypes.Text,
            link: `/projects/${daemon.project?.id}/environments/${daemon.environment?.id}/applications/${daemon.application?.id}`,
          },
          {
            label: 'Auto Generated',
            value: daemon.auto_generated,
            type: DetailsItemTypes.Boolean,
          },
        ],
      },
      {
        category: 'Details',
        items: [
          {
            label: 'Last updated',
            value: daemon.updated_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created at',
            value: daemon.created_at,
            type: DetailsItemTypes.Date,
          },
          {
            label: 'Created by',
            value: daemon.created_by_user?.name,
            type: DetailsItemTypes.Text,
          },
        ],
      },
    ]

    setDaemonDetails(detailsToComponent)
  }

  useEffect(() => {
    openedDaemon.data && formatDetailsToComponent(openedDaemon.data)
  }, [
    openedDaemon.data,
  ])

  return (
    <>
      {openedDaemon.loading && <Loading />}
      {!openedDaemon.loading && <ViewDetails data={daemonDetails} />}
    </>
  )
}

export default DaemonDetails
