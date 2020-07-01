import React, { useState, useEffect } from 'react'

import { useCronJobs } from 'app/redux/cron-jobs'

import useActionsReconciliation from 'app/hooks/actionsReconciliation'

import Table, { Column } from 'app/components/core/Table'
import Button from 'app/components/core/Button'
import Loader from 'app/components/core/Loader'
import DeleteDialog from 'app/components/core/DeleteDialog'

import { Container } from './styled'

const columns = [
  { id: 'pattern_human_readable', name: 'Frequency' },
  { id: 'pattern', name: 'Cron' },
  { id: 'run_as_user', name: 'User' },
  { id: 'command', name: 'Command' },
  { id: 'actions', name: 'Actions' },
]

const CronJobsTable = () => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})

  const { cron_jobs: { data }, deleteCronJobs, fetchCronJobsByProjectId } = useCronJobs()
  const cronJobsData = useActionsReconciliation(data, 'cron_jobs')

  const handleDialogOpen = (id) => {
    const cronJob = data.find(cronJob => cronJob.id === id)
    setDeleteItem(cronJob)
    setDialogOpen(true)
  }

  useEffect(() => {
    fetchCronJobsByProjectId()
  }, [])

  return (
    cronJobsData
      ? <Container>
        <DeleteDialog
          label='You are about to delete this Cron Job'
          isOpen={isOpen}
          item={item}
          onDelete={() => deleteCronJobs(item.id)}
          handleClose={() => setDialogOpen(false)}
        />

        <Table
          lastOnRight
          data={cronJobsData}
          columns={columns}
        >
          <Column columnId='pattern_human_readable' size={2} />
          <Column columnId='pattern' size={2} />
          <Column columnId='run_as_user' size={2} />
          <Column columnId='command' size={2} />

          <Column columnId='actions' size={2}>
            {(actions, id) => (
              actions?.status !== 'completed'
                ? <Loader variant='circle' alignLeft />
                : <Button
                  small
                  variant='outlined'
                  color='error'
                  background='white'
                  borderOpacity='0.8'
                  onClick={() => handleDialogOpen(id)}
                >
                  Delete
                </Button>
            )}
          </Column>
        </Table>

      </Container >
      : <Loader variant='circle' />

  )
}

export default CronJobsTable
