import React from 'react'
import SSHKeySummary from 'app/components/SSHKeys/SSHKeySummary'
import TableLayout from 'app/components/core/TableLayout'
import { Container } from './styled'
const SSHPage = (props) => (
  <Container>
    <TableLayout title='All SSH Keys' buttonMessage='ADD'>
      <SSHKeySummary />
    </TableLayout>
  </Container>
)

export default SSHPage
