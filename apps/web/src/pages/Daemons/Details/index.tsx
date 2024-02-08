import React, { useEffect, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import { useDaemons } from 'src/app/redux/daemons'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { formatDateTime } from 'src/utils/timeFormatters'
type Details = React.ComponentPropsWithoutRef<
  typeof ViewDetails
>['data'][number]

interface Daemon extends SdkModels.Daemon {
  created_by_user: {
    name: string
    email: string
  }
}

function DaemonDetails() {
  const [
    daemonDetails,
    setDaemonDetails,
  ] = useState<Details[]>([])

  const { openedDaemon } = useDaemons()

  const formatDetailsToComponent = (daemon: Daemon) => {
    const detailsToComponent: Details[] = [
      {
        label: 'Daemon',
        items: [
          { label: 'Name', value: daemon.name },
          {
            label: 'Command',
            value: daemon.command,
          },
          {
            label: 'Run as user',
            value: daemon.run_as_user,
          },
          {
            label: 'Working Directory',
            value: daemon.working_directory,
          },
          {
            label: 'Process to keep',
            value: daemon.process_count,
          },
          {
            label: 'Auto Generated',
            value: daemon.auto_generated,
          },
        ],
      },
      {
        label: 'Details',
        items: [
          {
            label: 'Last updated',
            value: formatDateTime(daemon.updated_at),
          },
          {
            label: 'Created at',
            value: formatDateTime(daemon.created_at),
          },
          {
            label: 'Created by',
            value: daemon.created_by_user?.name,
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
