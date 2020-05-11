import React, { useState, useEffect } from 'react'

import { useNetwork } from 'app/redux/network'

import useActionsReconciliation from 'app/hooks/actionsReconciliation'

import Button from 'app/components/core/Button'
import Loader from 'app/components/core/Loader'
import Table, { Column } from 'app/components/core/Table'
import DeleteDialog from 'app/components/core/DeleteDialog'

import { Container } from './styled'

const columns = [
  { id: 'name', name: 'Name' },
  { id: 'port_from', name: 'Port' },
  { id: 'ip_address_from', name: 'From IP Address' },
  { id: 'protocol', name: 'Protocolo' },
  { id: 'actions', name: 'Actions' },
]

const NetworkRulesTable = () => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})
  const { network: { data }, deleteNetworkRule, fetchNetworkRulesByProjectId } = useNetwork()
  const networks = useActionsReconciliation(data, 'networkrule')

  const handleDialogOpen = (id) => {
    const process = data.find(i => i.id === id)
    setDeleteItem(process)
    setDialogOpen(true)
  }

  useEffect(() => {
    fetchNetworkRulesByProjectId()
  }, [])

  return (
    networks
      ? <Container>
        <DeleteDialog
          label='You are about to delete this process'
          isOpen={isOpen}
          item={item}
          onDelete={() => deleteNetworkRule(item.id)}
          handleClose={() => setDialogOpen(false)}
        />

        <Table
          lastOnRight
          data={networks}
          columns={columns}
        >
          <Column columnId='name' size={2} />

          <Column columnId='port_from' size={2} />

          <Column columnId='ip_address_from' size={2} />

          <Column columnId='protocol' size={2} />

          <Column columnId='actions' size={3}>
            {(actions, id) => (
              actions?.status !== 'completed'
                ? <Loader variant='circle' alignLeft />
                : <Button
                  small
                  variant='outlined'
                  color='error'
                  background='white'
                  borderOpacity='0.8'
                  onClick={() => handleDialogOpen(id)}
                >
                  Delete
                </Button>
            )}
          </Column>
        </Table>

      </Container>
      : <Loader variant='circle' alignLeft />
  )
}

export default NetworkRulesTable
