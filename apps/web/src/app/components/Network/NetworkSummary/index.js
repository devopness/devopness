import React from 'react'

import TableLayout from 'app/components/core/TableLayout'

import NetworkTable from './NetworkTable'
import { Container } from './styled'

const Network = () => {
  return (
    <>
      <Container>
        {
          <TableLayout>
            <NetworkTable />
          </TableLayout>
        }
      </Container>
    </>
  )
}

export default Network
