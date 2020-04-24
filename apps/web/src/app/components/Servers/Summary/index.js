import React, { useEffect } from 'react'
import { navigate } from '@reach/router'

import { useServers } from 'app/redux/servers'
import SubMenu from 'app/components/core/SubMenu/index'
import TableLayout from 'app/components/core/TableLayout'

import ServersTable from './ServersTable'

const ServerSummary = () => {
  const menu = {
    titles: [
      'All Servers'
    ],
    buttons: [
      {
        label: 'Create',
        onClick: () => navigate('new/')
      }
    ]
  }

  const { servers, resetOpenedServer, openedServer } = useServers()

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
      <SubMenu menu={menu} />
      <TableLayout>
        <ServersTable />
      </TableLayout>
    </>
  )
}

export default ServerSummary
