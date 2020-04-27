import React from 'react'

import TableLayout from 'app/components/core/TableLayout'

import TaskTable from './TasksTable'

import { Container } from './styled'

const Tasks = () => (
  <Container>

    <TableLayout>
      <TaskTable />
    </TableLayout>
  </Container>
)
export default Tasks
