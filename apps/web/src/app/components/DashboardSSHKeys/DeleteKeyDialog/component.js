import React from 'react'
import PropTypes from 'prop-types'
import moment from 'moment'

import Dialog from 'app/components/core/Dialogs/BaseDialog'
import Table, { Column } from 'app/components/core/Table'
import FormContainer from './FormContainer'

const DeleteKeyDialog = ({
  isOpen,
  onDeleteKey,
  handleClose,
  sshKey,
  className
}) => {
  const columns = [
    { name: 'Name key', id: 'name' },
    { name: 'Created', id: 'created' },
    { name: 'Date', id: 'date' },
  ]

  const data = [
    {
      id: 'delete-ssh-key',
      item: {
        name: sshKey.name,
        created: 'Edu',
        date: undefined,
      }
    }
  ]

  const handleDelete = () => {
    onDeleteKey()
    handleClose()
  }

  return (
    <Dialog
      isOpen={isOpen}
      handleClose={handleClose}
      maxWidth='lg'
      className='dialog'
      title='Delete Key'
    >
      <div className={className}>
        <h1>Are you sure?</h1>
        <p>You are about to delete this key.</p>
        <div className='tableContainer'>
          <Table columns={columns} data={data}>
            <Column columnId='name' size={4}>
              {value => value}
            </Column>
            <Column columnId='created' size={4}>
              {value => value}
            </Column>
            <Column columnId='date' size={4}>
              {value => moment(value).format('LL')}
            </Column>
          </Table>
        </div>

        <FormContainer
          onDeleteKey={handleDelete}
          handleClose={handleClose}
        />
      </div>
    </Dialog>
  )
}

DeleteKeyDialog.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onDeleteKey: PropTypes.func.isRequired,
  sshKey: PropTypes.object.isRequired,
  className: PropTypes.string.isRequired,
}
export default DeleteKeyDialog
