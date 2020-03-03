import React, { useState } from 'react'
import PropTypes from 'prop-types'

import { Column } from 'app/components/core/Table'
import Loader from 'app/components/core/Loader'

import DeleteDialog from 'app/components/core/DeleteDialog'
import { Table, Button, Container } from './styled'

const columns = [
  { id: 'name', name: 'Name key' },
  { id: 'fingerprint', name: 'Fingerprint' },
  { id: 'actions', name: 'Actions' },
]

const SSHKeysTable = ({
  onDeleteKey,
  data,
  ...rest
}) => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})

  const handleDialogOpen = (id) =>
    () => {
      const sshKey = data.find(i => i.id === id)
      setDeleteItem(sshKey)
      setDialogOpen(true)
    }
  const handleDelete = () =>
    onDeleteKey(item.id)

  const handleClose = () =>
    setDialogOpen(false)

  return (
    <>
      <DeleteDialog
        label='You are about to delete this key.'
        isOpen={isOpen}
        item={item}
        onDelete={handleDelete}
        handleClose={handleClose}
      />

      <Container>
        <Table
          {...rest}
          lastOnRight
          data={data}
          columns={columns}
        >
          <Column columnId='name' size={2} />

          <Column columnId='fingerprint' size={8} />

          <Column columnId='actions' size={2}>
            {(actions, id) => (
              actions
                ? <Loader variant='circle' />
                : <Button
                  small
                  borderOpacity={0.8}
                  key={id}
                  color={actions ? '' : 'error'}
                  background={actions ? '' : 'white'}
                  variant={actions ? 'contained' : 'outlined'}
                  onClick={!actions && handleDialogOpen(id)}
                >
                  Delete
                </Button>
            )}
          </Column>
        </Table>
      </Container>
    </>
  )
}

SSHKeysTable.propTypes = {
  onDeleteKey: PropTypes.func.isRequired,
  data: PropTypes.array.isRequired,
}

export default SSHKeysTable
