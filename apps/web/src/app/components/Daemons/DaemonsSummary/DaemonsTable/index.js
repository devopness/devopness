import React, { useState, useEffect } from 'react'

import { useDaemons } from 'app/redux/daemons'

import useActionsReconciliation from 'app/hooks/actionsReconciliation'

import Table, { Column } from 'app/components/core/Table'
import Loader from 'app/components/core/Loader'
import DeleteDialog from 'app/components/core/DeleteDialog'
import Button from 'app/components/core/Button'
import { Container } from './styled'

const columns = [
  { id: 'command', name: 'Command' },
  { id: 'working_directory', name: 'Directory' },
  { id: 'process_count', name: 'Daemon' },
  { id: 'run_as_user', name: 'User' },
  { id: 'servers', name: 'Servers' },
  { id: 'actions', name: 'Actions' },
]

const DaemonsTable = () => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})

  const { daemons: { data }, deleteDaemons, fetchDaemonsByProjectId } = useDaemons()
  const daemons = useActionsReconciliation(data, 'daemons')

  const handleDialogOpen = (id) => {
    const daemons = data.find(daemon => daemon.id === id)
    setDeleteItem(daemons)
    setDialogOpen(true)
  }

  useEffect(() => {
    fetchDaemonsByProjectId()
  }, [])

  return (
    daemons
      ? <Container>
        <DeleteDialog
          label='You are about to delete this daemon'
          isOpen={isOpen}
          item={item}
          onDelete={() => deleteDaemons(item.id)}
          handleClose={() => setDialogOpen(false)}
        />

        <Table
          lastOnRight
          data={daemons}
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

export default DaemonsTable
