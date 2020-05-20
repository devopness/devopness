import React from 'react'

import TableLayout from 'app/components/core/TableLayout'

import LinkServersTable from './LinkServersTable'
import { Container } from './styled'

const Summary = () => {
  return (
    <>
      <Container>
        <TableLayout>
          <LinkServersTable />
        </TableLayout>
      </Container>
    </>
  )
}

export default Summary
