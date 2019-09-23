import React from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'

import Section from 'app/components/core/Section'
import { useSSHKeys } from 'app/redux/ssh-keys'

import SSHKeysTable from './SSHKeysTable'
import SSHKeysTableNoValue from './SSHKeysTable/NoState'
import Form from './Form'
import { GridItem } from './styled'

const DashboardSSHKeys = ({ className }) => {
  const columns = [
    { id: 'name', name: 'Name key' },
    { id: 'actions', name: 'Actions' },
  ]
  const { sshKeys, addSSHKeys, deleteSSHKeys } = useSSHKeys()
  const { data } = sshKeys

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
          {data && data.length
            ? <SSHKeysTable
              data={data}
              columns={columns}
              onDeleteKey={onDeleteKey}
            />
            : <SSHKeysTableNoValue />}
        </Section>
      </GridItem>
    </Grid>
  )
}

DashboardSSHKeys.propTypes = {
  className: PropTypes.string.isRequired,
}

export default DashboardSSHKeys
