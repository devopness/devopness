import React, { useState } from 'react'
import PropTypes from 'prop-types'

import { Column } from 'app/components/core/Table'
import Loader from 'app/components/core/Loader'
import DeleteDialog from 'app/components/core/DeleteDialog'

import { Table, Button, Container } from './styled'

const columns = [
  { id: 'frequency', name: 'Frequency' },
  { id: 'pattern', name: 'Cron' },
  { id: 'run_as_user', name: 'User' },
  { id: 'command', name: 'Command' },
  { id: 'actions', name: 'Actions' },
]

const TaskTable = ({
  onDelete,
  data,
  ...rest
}) => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})

  const handleDialogOpen = (id) =>
    () => {
      const task = data.find(i => i.id === id)
      console.log('opaaaaaaaaaaaaaaaaaaa')

      setDeleteItem(task)
      setDialogOpen(true)
    }
  return (
    data &&
    <Container>
      <DeleteDialog
        label='You are about to delete this task'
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
        <Column columnId='frequency' size={2} >
          Frequency
        </Column>

        <Column columnId='pattern' size={2} />

        <Column columnId='run_as_user' size={2} />
        <Column columnId='command' size={2} />

        <Column columnId='actions' size={2}>
          {(actions, id) => (
            actions
              ? <Loader variant='circle' />
              : <Button
                small
                borderOpacity={0.8}
                key={id}
                color={'error'}
                background={'white'}
                variant={'outlined'}
                onClick={handleDialogOpen(id)}
              >
                Delete
              </Button>
          )}
        </Column>
      </Table>

    </Container>
  )
}

TaskTable.propTypes = {
  onDelete: PropTypes.func.isRequired,
  data: PropTypes.array,
}

export default TaskTable
