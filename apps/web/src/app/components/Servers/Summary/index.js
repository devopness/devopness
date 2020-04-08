import React from 'react'
import { navigate } from '@reach/router'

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
