import React, { useState } from 'react'
import PropTypes from 'prop-types'

import Table, { Column } from 'app/components/core/Table'

import DeleteKeyDialog from '../DeleteKeyDialog'
import { Button } from './styled'

const columns = [
  { id: 'name', name: 'Name key' },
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

  return (
    <>
      <DeleteKeyDialog
        isOpen={isOpen}
        sshKey={item}
        onDeleteKey={() => onDeleteKey(item.id)}
        handleClose={() => setDialogOpen(false)}
      />
      <Table
        {...rest}
        lastOnRight
        data={data}
        columns={columns}
      >
        <Column columnId='name' size={10} />

        <Column columnId='actions' size={2}>
          {(value, id) => (
            <Button
              small
              borderOpacity={0.8}
              key={id}
              color='error'
              background='white'
              variant='outlined'
              onClick={handleDialogOpen(id)}
            >
              Delete
            </Button>
          )}
        </Column>
      </Table>
    </>
  )
}

SSHKeysTable.propTypes = {
  onDeleteKey: PropTypes.func.isRequired,
  data: PropTypes.array.isRequired,
}

export default SSHKeysTable
