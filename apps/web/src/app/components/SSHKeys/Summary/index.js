import React, { useState, useEffect } from 'react'
import useActionsReconciliation from 'app/hooks/actionsReconciliation'

import { useSSHKeys } from 'app/redux/ssh-keys'
import ListTable from 'app/components/core/ListTable'
import { getColor } from 'app/helpers/theme'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import DeleteDialog from 'app/components/core/DeleteDialog'
import { ActionsContainer, DeleteButton } from './styled'

const SSHPage = () => {
  const [isOpen, setDialogOpen] = useState(false)
  const [item, setDeleteItem] = useState({})
  const { sshKeys: { data }, deleteSSHKeys, fetchSSHKeys } = useSSHKeys()

  const actions = (data) => (
    <ActionsContainer>
      <DeleteButton onClick={() => handleDialogOpen(data.row && data.row.original && data.row.original.id)} />
    </ActionsContainer>
  )

  const columns = [
    { accessor: 'name', Header: 'Name key', Cell: data => <FirstCell icon={'key'} value={data.value} color={getColor('sshKey')} /> },
    { accessor: 'fingerprint', Header: 'Fingerprint' },
    { accessor: 'actions', Header: '', Cell: data => actions(data) },
  ]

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
    <>
      <DeleteDialog
        label='You are about to delete this key.'
        isOpen={isOpen}
        item={item}
        onDelete={() => deleteSSHKeys(item.id)}
        handleClose={() => setDialogOpen(false)}
      />
      <ListTable
        columns={columns}
        data={sshKeys || []}
        color={getColor('sshKey')}
        hoverColor={getColor('lightSshKey')}
        buttons
        loading={!sshKeys}
      />
    </>
  )
}

export default SSHPage
