import React, { useEffect } from 'react'
import { navigate } from '@reach/router'

import { useServers } from 'app/redux/servers'

import SubMenu from 'app/components/core/SubMenu/index'
import TableLayout from 'app/components/core/TableLayout'

import ServersTable from './ServersTable'

const ServerSummary = () => {
  const { servers } = useServers()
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

  useEffect(() => {
    !servers.loading && !servers.data.length && navigate('new/')
  }, [servers])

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
