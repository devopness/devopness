import React from 'react'
import { navigate } from '@reach/router'

import TableLayout from 'app/components/core/TableLayout'

import TaskTable from './TasksTable'

import SubMenu from 'app/components/core/SubMenu'

import { Container } from './styled'

const Tasks = () => {
  const menu = {
    titles: ['All SSH Keys'],
    buttons: [
      {
        label: 'Create',
        onClick: () => navigate('new/')
      }
    ]
  }
  return (
    <>
      <SubMenu menu={menu} />
      <Container>

        <TableLayout>
          <TaskTable />
        </TableLayout>
      </Container>
    </>
  )
}

export default Tasks
