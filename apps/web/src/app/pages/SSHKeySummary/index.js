import React from 'react'
import SSHKeySummary from 'app/components/SSHKeySummary'
import TableLayout from 'app/components/core/TableLayout'
import { Container } from './styled'
const SSHPage = (props) => (
  <Container>
    <TableLayout title='ALL SSH Keys' buttonMessage='ADD'>
      <SSHKeySummary />
    </TableLayout>
  </Container>
)

export default SSHPage
