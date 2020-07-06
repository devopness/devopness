import React from 'react'

import TableLayout from 'app/components/core/TableLayout'

import CronJobsTable from './CronJobsTable'

import { Container } from './styled'

const CronJobs = () => (
  <Container>
    <TableLayout>
      <CronJobsTable />
    </TableLayout>
  </Container>
)
export default CronJobs
