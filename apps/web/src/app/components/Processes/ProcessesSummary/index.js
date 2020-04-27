import React from 'react'

import TableLayout from 'app/components/core/TableLayout'

import ProcessesTable from './ProcessesTable'

import { Container } from './styled'

const Processes = () => {
  return (
    <>
      <Container>
        <TableLayout>
          <ProcessesTable />
        </TableLayout>
      </Container>
    </>
  )
}

export default Processes
