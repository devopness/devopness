import React, { useEffect, useState } from 'react'
import { useParams } from '@reach/router'

import { useDaemons } from 'app/redux/daemons'
import ViewDetails from '../../../components/ViewDetails'

const Daemon = () => {
  const [daemonData, setDaemonData] = useState([])
  const { daemonId } = useParams()

  const { openedDaemons, fetchDaemonsById, resetDaemonsData } = useDaemons()

  const formatDetailsToComponent = (daemon) => {
    const detailsToComponent = [
      {
        category: 'Daemon',
        items: [
          { label: 'Name', value: daemon.name, type: 'text' },
          { label: 'Command', value: daemon.command, type: 'text' },
          { label: 'Run as user', value: daemon.run_as_user, type: 'text' },
          { label: 'Working Directory', value: daemon.working_directory, type: 'text' },
          { label: 'Process to keep', value: daemon.process_count, type: 'text' },
          { label: 'Auto Generated', value: daemon.auto_generated, type: 'bool' },
        ]
      },
      {
        category: 'Details',
        items: [
          { label: 'Created at', value: daemon.created_at, type: 'date' },
          { label: 'Created by', value: daemon.created_by_user.email, type: 'text' },
        ]
      },
    ]

    setDaemonData(detailsToComponent)
  }

  useEffect(() => {
    if (openedDaemons.data) {
      formatDetailsToComponent(openedDaemons.data)
    }

    return () => {
      setDaemonData([])
    }
  }, [openedDaemons.data])

  useEffect(() => {
    resetDaemonsData()
    fetchDaemonsById(daemonId)

    return () => {
      setDaemonData([])
    }
  }, [])

  return (<ViewDetails data={daemonData} />)
}

export default Daemon
