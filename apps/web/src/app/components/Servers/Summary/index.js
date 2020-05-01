import React, { useEffect } from 'react'

import { useServers } from 'app/redux/servers'
import TableLayout from 'app/components/core/TableLayout'

import ServersTable from './ServersTable'

const ServerSummary = () => {
  const { resetOpenedServer, openedServer, fetchServersByProjectId } = useServers()
  useEffect(() => {
    fetchServersByProjectId()
  }, [])

  useEffect(() => {
    openedServer?.id && resetOpenedServer()
  }, [openedServer?.id])

  return (
    <>
      <TableLayout>
        <ServersTable />
      </TableLayout>
    </>
  )
}

export default ServerSummary
