import React, { useEffect } from 'react'
import { navigate, useParams } from '@reach/router'
import moment from 'moment'

import { useEnvironments } from 'app/redux/environments'

import Button from 'app/components/core/newButton'
import ListTable from 'app/components/core/ListTable'

import { getColor } from 'app/helpers/theme'

import { ActionsContainer } from './styled'

const EnvironmentTable = () => {
  const { projectId } = useParams()

  const { environments, fetchEnvironmentsByProjectId } = useEnvironments()

  const loadingData = (environments && environments.data && environments.data.length > 0) || false
  const environmentsData = loadingData && environments.data

  const data = environmentsData
    ? environmentsData.map(env => ({
      id: env.id,
      name: env.name,
      type: env.type,
      created_at: env.created_at
    }))
    : []

  const columns = [
    { accessor: 'type', Header: 'Type' },
    { accessor: 'name', Header: 'Name' },
    {
      accessor: 'created_at',
      Header: 'CREATE DATE',
      Cell: data => moment(data.created_at).format('DD MMM YYYY, HH:mm a')
    },
    {
      accessor: 'action',
      Header: '',
      Cell: data => actions(data)
    },
  ]

  const actions = (data) => {
    const { row } = data
    return (
      <ActionsContainer key={row.id} >
        <Button
          small
          onClick={() => navigate(`/projects/${projectId}/environments/${row.original.id}/link-servers/`)}
        >
          LINK SERVERS
        </Button>
      </ActionsContainer>
    )
  }

  useEffect(() => {
    fetchEnvironmentsByProjectId()
  }, [])

  return (
    <>
      <ListTable
        columns={columns}
        data={data}
        loading={!loadingData}
        buttons
        color={getColor('environment')}
        hoverColor={getColor('lightEnvironment')}
      />
    </>
  )
}

export default EnvironmentTable
