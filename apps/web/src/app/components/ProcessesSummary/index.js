import React from 'react'

import { useProcesses } from 'app/redux/processes'
import TableLayout from 'app/components/TableLayout'

import ProcessesTable from './ProcessesTable'

const Processes = () => {
  const { processes, deleteProcess } = useProcesses()

  const onDeleteTask = (id) => {
    deleteProcess(id)
  }

  return (
    <div>
      {
        processes &&

        <TableLayout>
          <ProcessesTable data={processes.data} onDelete={onDeleteTask} />
        </TableLayout>
      }
    </div>
  )
}

export default Processes
