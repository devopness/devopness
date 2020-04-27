import React from 'react'
import { navigate } from '@reach/router'

import SubMenu from 'app/components/core/SubMenu'
import TableLayout from 'app/components/core/TableLayout'

import EnvironmentTable from './EnvironmentTable'
import { Container } from './styled'

const Environment = () => {
  const menu = {
    titles: ['View all'],
    buttons: [
      {
        label: 'New Environment',
        onClick: () => navigate('new/')
      }
    ]
  }
  return (
    <>
      <SubMenu menu={menu} />

      <Container>
        {
          <TableLayout>
            <EnvironmentTable />
          </TableLayout>
        }
      </Container>
    </>
  )
}

export default Environment
