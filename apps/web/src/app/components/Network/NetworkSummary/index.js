import React from 'react'

import { navigate } from '@reach/router'
import SubMenu from 'app/components/core/SubMenu'
import { useNetwork } from 'app/redux/network'
import TableLayout from 'app/components/core/TableLayout'

import NetworkTable from './NetworkTable'

import { Container } from './styled'

const Network = () => {
  const { network, deleteNetworkRule } = useNetwork()

  const onDeleteNetwork = (id) => {
    deleteNetworkRule(id)
  }

  const menu = {
    titles: ['All Network Rules'],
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

      <Container>
        {
          <TableLayout>
            <NetworkTable data={network.data} onDelete={onDeleteNetwork} />
          </TableLayout>
        }
      </Container>
    </>
  )
}

export default Network
