import React from 'react'

import Dialog from 'app/components/core/Dialogs/BaseDialog'
import Table, { Column } from 'app/components/core/Table'
import moment from 'moment'
import PropTypes from 'prop-types'

import Form from './Form'
import { Container, TableContainer, Header, SubText } from './styled'

const DeleteDialog = ({
  isOpen,
  onDelete,
  handleClose,
  item,
  label,
  hearderTitle,
  labelFormDelete,
}) => {
  const data = item ? [item] : []

  const columns = [
    {
      name: item?.name ? 'Name key' : 'Command',
      id: item?.name ? 'name' : 'command',
    },
    { name: 'Created', id: 'created_at' },
    { name: 'Last Update', id: 'updated_at' },
  ]

  const handleDelete = () => {
    onDelete()
    handleClose()
  }

  return (
    <Dialog
      isOpen={isOpen}
      handleClose={handleClose}
      maxWidth="lg"
      className="dialog"
      title="Delete"
    >
      <Container>
        <Header className="translate">{hearderTitle || 'Are you sure?'}</Header>
        <SubText className="translate">{label}</SubText>

        <TableContainer>
          <Table columns={columns} data={data} bigHeader>
            <Column columnId={item?.name ? 'name' : 'command'} size={4} />

            <Column columnId="created_at" size={4}>
              {(value) => moment(value).format('LL')}
            </Column>

            <Column columnId="updated_at" size={4}>
              {(value) => moment(value).format('LL')}
            </Column>
          </Table>
        </TableContainer>

        <Form
          onDelete={handleDelete}
          handleClose={handleClose}
          labelDelete={labelFormDelete}
        />
      </Container>
    </Dialog>
  )
}

DeleteDialog.propTypes = {
  isOpen: PropTypes.bool,
  handleClose: PropTypes.func,
  onDelete: PropTypes.func,
  item: PropTypes.object,
  label: PropTypes.string,
  hearderTitle: PropTypes.string,
  labelFormDelete: PropTypes.string,
}
export default DeleteDialog
