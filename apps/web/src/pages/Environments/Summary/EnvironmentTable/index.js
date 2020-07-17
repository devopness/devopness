import React, { useEffect } from 'react'
import { navigate } from '@reach/router'
import moment from 'moment'

import { useEnvironments } from 'app/redux/environments'

import Button from '../../../../components/Buttons'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import ListTable from 'app/components/core/ListTable'
import Tooltip from 'app/components/core/Tooltip'

import { getColor } from 'app/helpers/theme'

import {
  ActionsContainer,
  CircleText,
  BoxList,
  BoxItem
} from './styled'

const EnvironmentTable = () => {
  const { environments, fetchEnvironmentsByProjectId } = useEnvironments()

  const loadingData = (environments && environments.data && environments.data.length > 0) || false
  const environmentsData = loadingData && environments.data

  const data = environmentsData
    ? environmentsData.map(env => ({
      id: env.id,
      name: env.name,
      type: env.type,
      servers: env.servers,
      created_at: env.created_at
    }))
    : []

  const setTooltipOfText = (value) => (<>
    <Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>
  </>)

  const setCustomTooltip = (value) => {
    const listItems = value ? value.map(({ hostname }) => (`Self-hosting [${hostname}]`)) : []

    const tooltipHtml = <BoxList>{ listItems.map((item, index) => (<BoxItem key={index}>{item}</BoxItem>)) }</BoxList>

    return (<>
      <Tooltip
        title={tooltipHtml}
        disabled={!listItems.length}
        styles={{
          backgroundColor: getColor('server'),
          color: getColor('white'),
        }}
      >
        <CircleText>{listItems.length}</CircleText>
      </Tooltip>
    </>)
  }

  const columns = [
    {
      accessor: 'type',
      Header: 'Type',
      Cell: data => <FirstCell color={getColor('environment')} icon={'selfHosted'} value={setTooltipOfText(data.value)} />
    },
    {
      accessor: 'name',
      Header: 'Name',
      Cell: data => setTooltipOfText(data.value)
    },
    {
      accessor: 'created_at',
      Header: 'CREATE DATE',
      Cell: data => setTooltipOfText(moment(data.value).format('DD MMM YYYY, HH:mm a'))
    },
    {
      accessor: 'servers',
      Header: 'Servers',
      Cell: data => setCustomTooltip(data.value)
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
          typeSize={'medium'}
          buttonType='outlinedSecondary'
          onClick={() => navigate(`${row.original.id}/`)}
        >
          Details
        </Button>

        <Button
          typeSize={'medium'}
          onClick={() => navigate(`${row.original.id}/link-servers/`)}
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
        buttons
        loading={!loadingData}
        color={getColor('environment')}
        hoverColor={getColor('lightEnvironment')}
        module='environments'
      />
    </>
  )
}

export default EnvironmentTable
