import React, { useEffect } from 'react'

import { useTasks } from 'app/redux/tasks'
import TaskTable from './TasksTable'
const Tasks = () => {
  const { tasks, deleteTasks } = useTasks()

  useEffect(() => {
    console.log('opaaaaaaaaaaaaaaaaaaaa')
    console.log(tasks)
  }, [tasks])

  const onDeleteTask = (id) => {
    deleteTasks(id)
  }

  return (
    <div>
      {
        tasks &&
        <TaskTable data={tasks.data} onDelete={onDeleteTask} />
      }
    </div>
  )
}

export default Tasks
