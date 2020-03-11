import React, { useEffect } from 'react'

import { useNetwork } from 'app/redux/network'
import TableLayout from 'app/components/core/TableLayout'

import NetworkTable from './NetworkTable'

const Network = () => {
  const { network, deleteNetwork, fetchNetworkRulesByProjectId } = useNetwork()

  useEffect(() => {
    fetchNetworkRulesByProjectId()
  }, [])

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

export default Network
