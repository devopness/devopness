import React from 'react'

import TableLayout from 'app/components/core/TableLayout'

import EnvironmentTable from './EnvironmentTable'
import { Container } from './styled'

const EnvironmentSummary = () => {
  return (
    <>
      <Container>
        <TableLayout>
          <EnvironmentTable />
        </TableLayout>
      </Container>
    </>
  )
}

export default EnvironmentSummary
