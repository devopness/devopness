import React, { useState } from 'react'
import PropTypes from 'prop-types'
import Grid from '@material-ui/core/Grid'

import Section from 'app/components/core/Section'
import SSHKeysTable from './SSHKeysTable'

import FormContainer from './FormContainer'
import { GridItem } from './styled'

const DashboardSSHKeys = ({ className }) => {
  const [data, setData] = useState([])
  const columns = [
    { id: 'name', name: 'Name key' },
    { id: 'actions', name: 'Actions' },
  ]

  const onSetData = (value) => {
    const item = {
      id: `${value.name}_${data.length + 1}`,
      item: {
        ...value,
        actions: '',
      },
    }
    setData([
      ...data,
      item,
    ])
  }
  const onDeleteKey = (id) => {
    setData(data.filter(item => item.id !== id))
  }

  return (
    <Grid container spacing={5} className={className}>
      <GridItem item md={6} xs={12}>
        <FormContainer onSetData={onSetData} />
      </GridItem>

      <GridItem item md={6} xs={12}>
        <Section title='Active Keys'>
          <SSHKeysTable
            data={data}
            columns={columns}
            onDeleteKey={onDeleteKey}
          />
        </Section>
      </GridItem>
    </Grid>
  )
}

DashboardSSHKeys.propTypes = {
  className: PropTypes.string.isRequired,
}

export default DashboardSSHKeys
