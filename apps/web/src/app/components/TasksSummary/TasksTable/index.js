import React, { useState } from 'react'
import { useActions } from 'app/redux/actions'
import { useTasks } from 'app/redux/tasks'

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

const TaskTable = () => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState()
  const { tasks: { data }, deleteTasks } = useTasks()
  const { getFilteredActionsByResource } = useActions()

  const taskActions = getFilteredActionsByResource('task')

  const tasks = data &&
    data.map((task) => {
      taskActions.map(taskAction => {
        if (
          taskAction &&
          taskAction.resource &&
          taskAction.resource.id &&
          taskAction.resource.id === task.id
        ) {
          task.actions = [taskAction]
        }
      })
      return task
    })
      .sort((a, b) => (
        new Date(b.created_at) - new Date(a.created_at)
      ))

  const handleDialogOpen = (id) => {
    const task = data.find(task => task.id === id)
    setDeleteItem(task)
    setDialogOpen(true)
  }

  return (
    tasks
      ? <Container>
        <DeleteDialog
          label='You are about to delete this task'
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
          <Column columnId='frequency' size={2} >
            Frequency
          </Column>

          <Column columnId='pattern' size={2} />

          <Column columnId='run_as_user' size={2} />
          <Column columnId='command' size={2} />

          <Column columnId='actions' size={2}>
            {(actions, id) => {
              return (
                actions && actions.filter((action) => action.status !== 'completed').length > 0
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
              )
            }}
          </Column>
        </Table>

      </Container >
      : <Loader variant='circle' />

  )
}

export default TaskTable
