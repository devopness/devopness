import React from 'react'

import { useProcesses } from 'app/redux/processes'

import ProcessesTable from './ProcessesTable'

const Tasks = () => {
  const { processes, deleteProcess } = useProcesses()

  const onDeleteTask = (id) => {
    deleteProcess(id)
  }

  return (
    <div>
      {
        processes &&
        <ProcessesTable data={processes.data} onDelete={onDeleteTask} />
      }
    </div>
  )
}

export default Tasks
