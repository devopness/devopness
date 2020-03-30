import React from 'react'
import TableLayout from 'app/components/core/TableLayout'

import ServersTable from './ServersTable'
import SubMenu from 'app/components/core/SubMenu/index'

const ServerSummary = () => {
  const menu = {
    titles: [
      'All Servers'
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
