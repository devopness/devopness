import React, { useState, useEffect } from 'react'

import { useProcesses } from 'app/redux/processes'

import useActionsReconciliation from 'app/hooks/actionsReconciliation'

import Button from 'app/components/core/Button'
import { Column } from 'app/components/core/Table'
import Loader from 'app/components/core/Loader'
import DeleteDialog from 'app/components/core/DeleteDialog'

import { Table, Container } from './styled'

const columns = [
  { id: 'command', name: 'Command' },
  { id: 'working_directory', name: 'Directory' },
  { id: 'process_count', name: 'Process' },
  { id: 'run_as_user', name: 'User' },
  { id: 'servers', name: 'Servers' },
  { id: 'actions', name: 'Actions' },
]

const ProcessesTable = () => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})

  const { processes: { data }, deleteProcess, fetchProcessesByProjectId } = useProcesses()
  const processes = useActionsReconciliation(data, 'process')

  const handleDialogOpen = (id) => {
    const process = data.find(i => i.id === id)
    setDeleteItem(process)
    setDialogOpen(true)
  }

  useEffect(() => {
    fetchProcessesByProjectId()
  }, [])

  return (
    processes
      ? <Container>
        <DeleteDialog
          label='You are about to delete this process'
          isOpen={isOpen}
          item={item}
          onDelete={() => deleteProcess(item.id)}
          handleClose={() => setDialogOpen(false)}
        />

        <Table
          lastOnRight
          data={processes}
          columns={columns}
        >
          <Column columnId='command' size={2} />

          <Column columnId='working_directory' size={4} />

          <Column columnId='process_count' size={2} />

          <Column columnId='run_as_user' size={2} />

          <Column columnId='servers' size={2} />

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

      </Container>
      : <Loader variant='circle' alignLeft />
  )
}

export default ProcessesTable
