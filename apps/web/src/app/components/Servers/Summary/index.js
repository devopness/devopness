import React, { useEffect } from 'react'
import { navigate } from '@reach/router'

import { useServers } from 'app/redux/servers'
import TableLayout from 'app/components/core/TableLayout'

import ServersTable from './ServersTable'

const ServerSummary = () => {
  const { servers, resetOpenedServer, openedServer, fetchServersByProjectId } = useServers()
  useEffect(() => {
    fetchServersByProjectId()
  }, [])

  useEffect(() => {
    if (!servers.loading && !servers.data.length) {
      const debounce = setTimeout(() => navigate('new/'), 500)
      return () => clearTimeout(debounce)
    }
  }, [servers])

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
