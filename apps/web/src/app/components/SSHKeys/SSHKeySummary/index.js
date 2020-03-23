import React from 'react'
import PropTypes from 'prop-types'

import SSHKeysTableNoValue from 'app/components/core/ZeroState'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useActions } from 'app/redux/actions'

import SSHKeysTable from './SSHKeysTable'

import sshKeyImage from 'assets/images/ssh_key.svg'

import { Container } from './styled'

const SSHKeySummary = ({ className }) => {
  const { sshKeys, deleteSSHKeys } = useSSHKeys()
  const { getPendingFilteredActions } = useActions()
  const pendingSSHKeys = getPendingFilteredActions('sshkey')
  const { data } = sshKeys

  const SSHKeys = data && data.map((key) => {
    pendingSSHKeys.map(pendingKey => {
      if (pendingKey &&
        pendingKey.resource &&
        pendingKey.resource.id &&
        pendingKey.resource.id === key.id) { key.actions = pendingKey }
    })
    return key
  })

  const onDeleteKey = (id) => {
    deleteSSHKeys(id)
  }

  return (
    <Container>
      {SSHKeys && SSHKeys.length
        ? <SSHKeysTable
          data={SSHKeys}
          onDeleteKey={onDeleteKey}
        />
        : <SSHKeysTableNoValue
          src={sshKeyImage}
          text={'Insert your SSH keys!'}
        />}
    </Container>
  )
}

SSHKeySummary.propTypes = {
  className: PropTypes.string.isRequired,
}

export default SSHKeySummary
