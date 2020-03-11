import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'

import { useNetwork } from 'app/redux/network'

import Loader from 'app/components/core/Loader'
import { Column } from 'app/components/core/Table'
import DeleteDialog from 'app/components/core/DeleteDialog'

import { Table, Button, Container } from './styled'

const columns = [
  { id: 'name', name: 'Name' },
  { id: 'port_from', name: 'Port' },
  { id: 'ip_address_from', name: 'From IP Address' },
  { id: 'protocol', name: 'Protocolo' },
  { id: 'actions', name: 'Actions' },
]

const NetworkRulesTable = ({
  onDelete,
  data,
  ...rest
}) => {
  const { fetchNetworkRulesByProjectId } = useNetwork()
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})

  useEffect(() => {
    fetchNetworkRulesByProjectId()
  }, [])

  const handleDialogOpen = (id) => {
    const deleteItem = data.filter(network => network.id === id)

    setDeleteItem(deleteItem[0])
    setDialogOpen(true)
  }
  return (
    data
      ? <Container>
        <DeleteDialog
          label='You are about to delete this process'
          isOpen={isOpen}
          item={item}
          onDelete={() => onDelete(item.id)}
          handleClose={() => setDialogOpen(false)}
        />

        <Table
          {...rest}
          lastOnRight
          data={data}
          columns={columns}
        >
          <Column columnId='name' size={2} />

          <Column columnId='port_from' size={2} />

          <Column columnId='ip_address_from' size={2} />

          <Column columnId='protocol' size={2} />

          <Column columnId='actions' size={3}>
            {(_, id) => (
              <Button
                small
                borderOpacity={0.8}
                key={id}
                color={'error'}
                background={'white'}
                variant={'outlined'}
                onClick={() => handleDialogOpen(id)}
              >
                Delete
              </Button>
            )}
          </Column>
        </Table>

      </Container>
      : <Loader variant='circle' />
  )
}

NetworkRulesTable.propTypes = {
  onDelete: PropTypes.func.isRequired,
  data: PropTypes.array,
}

export default NetworkRulesTable
