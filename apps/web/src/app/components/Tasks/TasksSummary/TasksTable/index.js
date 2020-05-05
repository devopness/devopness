import React, { useState, useEffect } from 'react'

import { useTasks } from 'app/redux/tasks'

import useActionsReconciliation from 'app/hooks/actionsReconciliation'

import Button from 'app/components/core/Button'
import { Column } from 'app/components/core/Table'
import Loader from 'app/components/core/Loader'
import DeleteDialog from 'app/components/core/DeleteDialog'

import { Table, Container } from './styled'

const columns = [
  { id: 'pattern_human_readable', name: 'Frequency' },
  { id: 'pattern', name: 'Cron' },
  { id: 'run_as_user', name: 'User' },
  { id: 'command', name: 'Command' },
  { id: 'actions', name: 'Actions' },
]

const TaskTable = () => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})

  const { tasks: { data }, deleteTasks, fetchTasksByProjectId } = useTasks()
  const tasks = useActionsReconciliation(data, 'task')

  const handleDialogOpen = (id) => {
    const task = data.find(task => task.id === id)
    setDeleteItem(task)
    setDialogOpen(true)
  }

  useEffect(() => {
    fetchTasksByProjectId()
  }, [])

  return (
    tasks
      ? <Container>
        <DeleteDialog
          label='You are about to delete this Task'
          isOpen={isOpen}
          item={item}
          onDelete={() => deleteTasks(item.id)}
          handleClose={() => setDialogOpen(false)}
        />

        <Table
          lastOnRight
          data={tasks}
          columns={columns}
        >
          <Column columnId='pattern_human_readable' size={2} />
          <Column columnId='pattern' size={2} />
          <Column columnId='run_as_user' size={2} />
          <Column columnId='command' size={2} />

          <Column columnId='actions' size={2}>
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

      </Container >
      : <Loader variant='circle' />

  )
}

export default TaskTable
