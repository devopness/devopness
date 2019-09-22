import React, { useState } from 'react'
import PropTypes from 'prop-types'

import Table, { Column } from 'app/components/core/Table'
import StatusAction from 'app/components/core/StatusAction'

import DeleteKeyDialog from '../DeleteKeyDialog'

const SSHKeysTable = ({
  onDeleteKey,
  data,
  ...rest
}) => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})

  const handleDialogOpen = (id) => {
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
      <Table data={data} {...rest}>
        <Column columnId='name' size={9}>
          {value => value}
        </Column>

        <Column columnId='actions' size={3}>
          {(value, id) => (
            <StatusAction
              key={id}
              type='error'
              onClick={() => handleDialogOpen(id)}
              text='Delete'
            />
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
