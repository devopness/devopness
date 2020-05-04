import React from 'react'
import TableLayout from 'app/components/core/TableLayout'

import SSHKeySummary from 'app/components/SSHKeys/SSHKeySummary'

import { Container } from './styled'

const SSHPage = (props) => (
  <>
    <Container>
      <TableLayout>
        <SSHKeySummary />
      </TableLayout>
    </Container>
  </>
)

export default SSHPage
