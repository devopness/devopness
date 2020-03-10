import React from 'react'

import { useProcesses } from 'app/redux/processes'
import TableLayout from 'app/components/core/TableLayout'

import ProcessesTable from './ProcessesTable'

const Processes = () => {
  const { processes, deleteProcess } = useProcesses()

  const onDeleteProcess = (id) => {
    deleteProcess(id)
  }

  return (
    <div>
      {
        processes &&
        <TableLayout title='All processes' buttonMessage='CREATE'>
          <ProcessesTable data={processes.data} onDelete={onDeleteProcess} />
        </TableLayout>
      }
    </div>
  )
}

export default Processes
