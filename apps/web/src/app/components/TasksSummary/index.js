import React from 'react'

import TableLayout from 'app/components/core/TableLayout'

import TaskTable from './TasksTable'

const Tasks = () => {
  return (
    <TableLayout title='All tasks scheduled' buttonMessage='CREATE'>
      <TaskTable />
    </TableLayout>
  )
}

export default Tasks
