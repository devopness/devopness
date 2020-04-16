import React from 'react'

import { navigate } from '@reach/router'
import SubMenu from 'app/components/core/SubMenu'
import TableLayout from 'app/components/core/TableLayout'

import ProcessesTable from './ProcessesTable'

import { Container } from './styled'

const Processes = () => {
  const menu = {
    titles: ['All processes'],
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
          <ProcessesTable />
        </TableLayout>
      </Container>
    </>
  )
}

export default Processes
