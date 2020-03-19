import React from 'react'
import TableLayout from 'app/components/core/TableLayout'

import ServersTable from './ServersTable'

const ServerSummary = () => {
  return (
    <TableLayout title='All Servers' buttonMessage='Create'>
      <ServersTable />
    </TableLayout>
  )
}

export default ServerSummary
