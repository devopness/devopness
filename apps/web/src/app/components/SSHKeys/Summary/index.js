import React from 'react'
import { navigate } from '@reach/router'
import SubMenu from 'app/components/core/SubMenu'
import TableLayout from 'app/components/core/TableLayout'

import SSHKeySummary from 'app/components/SSHKeys/SSHKeySummary'

import { Container } from './styled'

const SSHPage = (props) => {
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
          <SSHKeySummary />
        </TableLayout>
      </Container>
    </>
  )
}

export default SSHPage
