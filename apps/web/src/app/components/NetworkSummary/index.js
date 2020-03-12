import React from 'react'

import { useNetwork } from 'app/redux/network'
import TableLayout from 'app/components/core/TableLayout'

import NetworkTable from './NetworkTable'

const Network = () => {
  const { network, deleteNetworkRule } = useNetwork()

  const onDeleteNetwork = (id) => {
    deleteNetworkRule(id)
  }

  return (
    <div>
      {
        <TableLayout title='All Firewall Rules' buttonMessage='CREATE'>
          <NetworkTable data={network.data} onDelete={onDeleteNetwork} />
        </TableLayout>
      }
    </div>
  )
}

export default Network
