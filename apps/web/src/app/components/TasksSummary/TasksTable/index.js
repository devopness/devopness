import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { useActions } from 'app/redux/actions'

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
  const [tasks, setTasks] = useState([])

  const { getPendingFilteredActions } = useActions()

  const pendingTasks = getPendingFilteredActions('task')
  const getTasks = () =>
    data && data.map((task) => {
      pendingTasks.map(pendingTask => {
        if (
          pendingTask &&
          pendingTask.resource &&
          pendingTask.resource.id &&
          pendingTask.resource.id === task.id
        ) { task.actions = pendingTask } else {
          delete task.actions
        }
      })
      return task
    })

  const handleDialogOpen = (id) => {
    const task = data.find(i => i.id === id)
    setDeleteItem(task)
    setDialogOpen(true)
  }

  useEffect(() => {
    setTasks(getTasks())
  }, [data])

  return (
    tasks &&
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
        data={tasks}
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
                onClick={() => handleDialogOpen(id)}
              >
                Delete
              </Button>
          )}
        </Column>
      </Table>

    </Container >
  )
}

TaskTable.propTypes = {
  onDelete: PropTypes.func.isRequired,
  data: PropTypes.array,
}

export default TaskTable
