import React, { useState, useEffect } from 'react'

import sshKeyImage from 'assets/images/ssh_key.svg'

import useActionsReconciliation from 'app/hooks/actionsReconciliation'

import { useSSHKeys } from 'app/redux/ssh-keys'

import Loader from 'app/components/core/Loader'
import { Column } from 'app/components/core/Table'
import DeleteDialog from 'app/components/core/DeleteDialog'
import SSHKeysTableNoValue from 'app/components/core/ZeroState'

import { Table, Button, Container } from './styled'

const columns = [
  { id: 'name', name: 'Name key' },
  { id: 'fingerprint', name: 'Fingerprint' },
  { id: 'actions', name: 'Actions' },
]

const SSHKeysTable = () => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})
  const { sshKeys: { data }, deleteSSHKeys, fetchSSHKeys } = useSSHKeys()

  const sshKeys = useActionsReconciliation(data, 'sshkey')

  const handleDialogOpen = (id) => {
    const sshKey = data.find(i => i.id === id)
    setDeleteItem(sshKey)
    setDialogOpen(true)
  }

  useEffect(() => {
    fetchSSHKeys()
  }, [])

  return (
    !sshKeys
      ? <SSHKeysTableNoValue
        src={sshKeyImage}
        text={'Insert your SSH keys!'}
      />
      : <>
        <DeleteDialog
          label='You are about to delete this key.'
          isOpen={isOpen}
          item={item}
          onDelete={() => deleteSSHKeys(item.id)}
          handleClose={() => setDialogOpen(false)}
        />

        <Container>
          <Table
            lastOnRight
            data={sshKeys}
            columns={columns}
          >
            <Column columnId='name' size={2} />

            <Column columnId='fingerprint' size={8} />

            <Column columnId='actions' size={2}>
              {(actions, id) => (
                actions?.status !== 'completed'
                  ? <Loader variant='circle' alignLeft />
                  : <Button
                    small
                    borderOpacity={0.8}
                    key={id}
                    color={'error'}
                    background={'white'}
                    variant={'outlined'}
                    onClick={() => handleDialogOpen(id)}
                  >
                    Delete
                  </Button>
              )}
            </Column>
          </Table>
        </Container>
      </>
  )
}

export default SSHKeysTable
