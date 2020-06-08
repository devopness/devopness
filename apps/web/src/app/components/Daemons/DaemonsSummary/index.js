import React from 'react'

import TableLayout from 'app/components/core/TableLayout'

import DaemonsTable from './DaemonsTable'

import { Container } from './styled'

const Daemons = () => {
  return (
    <>
      <Container>
        <TableLayout>
          <DaemonsTable />
        </TableLayout>
      </Container>
    </>
  )
}

export default Daemons
