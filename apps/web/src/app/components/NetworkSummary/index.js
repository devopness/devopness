import React from 'react'

import { useNetwork } from 'app/redux/network'
import TableLayout from 'app/components/core/TableLayout'

import NetworkTable from './NetworkTable'

const Processes = () => {
  const { network, deleteNetwork } = useNetwork()

  const onDeleteNetwork = (id) => {
    deleteNetwork(id)
  }

  return (
    <div>
      {
        network &&
        <TableLayout title='All Firewall Rules' buttonMessage='CREATE'>
          <NetworkTable data={network.data} onDelete={onDeleteNetwork} />
        </TableLayout>
      }
    </div>
  )
}

export default Processes
