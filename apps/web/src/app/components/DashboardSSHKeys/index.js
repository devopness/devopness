import React from 'react'
import PropTypes from 'prop-types'

import Section from 'app/components/core/Section'
import SSHKeysTableNoValue from 'app/components/core/ZeroState'
import { useSSHKeys } from 'app/redux/ssh-keys'
import { useActions } from 'app/redux/actions'

import SSHKeysTable from './SSHKeysTable'

import sshKeyImage from 'assets/images/ssh_key.svg'

import Form from './Form'
import { Grid, GridItem } from './styled'

const DashboardSSHKeys = ({ className }) => {
  const { sshKeys, addSSHKeys, deleteSSHKeys } = useSSHKeys()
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

  const onSetData = (value) => {
    addSSHKeys(value)
  }

  const onDeleteKey = (id) => {
    deleteSSHKeys(id)
  }

  return (
    <Grid container spacing={5} className={className}>
      <GridItem item md={6} xs={12}>
        <Form onSetData={onSetData} />
      </GridItem>

      <GridItem item md={6} xs={12}>
        <Section title='Active Keys'>
          {SSHKeys && SSHKeys.length
            ? <SSHKeysTable
              data={SSHKeys}
              onDeleteKey={onDeleteKey}
            />
            : <SSHKeysTableNoValue
              src={sshKeyImage}
              text={'Insert your SSH keys!'}
            />}
        </Section>
      </GridItem>
    </Grid>
  )
}

DashboardSSHKeys.propTypes = {
  className: PropTypes.string.isRequired,
}

export default DashboardSSHKeys
