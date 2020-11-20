import React, { useEffect, useState, memo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import moment from 'moment'

import Button, { ButtonType } from '../../../components/Button'
import FirstCell from '../../../app/components/core/ListTable/FirstCell'
import ListTable from '../../../app/components/core/ListTable'
import Tooltip from '../../../app/components/core/Tooltip'

import { useEnvironments } from '../../../app/redux/environments'

import { getColor } from '../../../app/helpers/theme'

import {
  ActionsContainer,
  CircleText,
  BoxList,
  BoxItem
} from './styled'

const EnvironmentSummary = () => {
  const [loadData, setLoadData] = useState(true)
  const [tableData, setTableData] = useState<SdkModels.Environment[]>([])

  const { environments, fetchEnvironmentsByProjectId } = useEnvironments()

  const setTooltipOfText = (value: any) => (
    <Tooltip
      title={value}
      onlyWithEllipsisPoints
      styles={null}
      disabled={false}
      simpleText={false}
    >
      {value}
    </Tooltip>
  )

  const setCustomTooltip = (listItems: string[]) => {
    const tooltipHtml = <BoxList>
      {
        listItems.map((item, index: number) => (<BoxItem key={index}>{item}</BoxItem>))
      }
    </BoxList>

    return (
      <Tooltip
        title={tooltipHtml}
        disabled={!listItems.length}
        styles={{
          backgroundColor: getColor('server'),
          color: getColor('white'),
        }}
        simpleText={false}
        onlyWithEllipsisPoints={false}
      >
        <CircleText>{listItems.length}</CircleText>
      </Tooltip>
    )
  }

  const columns = [
    {
      accessor: 'type',
      Header: 'Type',
      Cell: (data: any) => (<FirstCell
        color={getColor('environment')}
        icon={'cubes'}
        value={setTooltipOfText(data.value)}
      />)
    },
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: any) => setTooltipOfText(data.value)
    },
    {
      accessor: 'created_at',
      Header: 'Create date',
      Cell: (data: any) => setTooltipOfText(moment(data.value).format('DD MMM YYYY, HH:mm a'))
    },
    {
      accessor: 'servers',
      Header: 'Servers',
      Cell: (data: any) => {
        const listServers: SdkModels.Server[] = data.value || []

        const listItems = listServers.map((server) => (`${server.hostname} [Self-hosting]`))

        return setCustomTooltip(listItems)
      }
    },
    {
      accessor: 'action',
      Header: '',
      Cell: (data: any) => actions(data)
    },
  ]

  const actions = (data: any) => {
    const { row } = data
    return (
      <ActionsContainer key={row.id} >
        <Button
          type='button'
          typeSize={'medium'}
          buttonType={ButtonType.OutlinedSecondary}
          onClick={() => navigate(`${row.original.id}/`)}
        >
          Details
        </Button>

        <Button
          type='button'
          typeSize={'medium'}
          onClick={() => navigate(`${row.original.id}/link-servers/`)}
        >
          LINK SERVERS
        </Button>
      </ActionsContainer>
    )
  }

  useEffect(() => {
    if (environments.data) {
      setTableData(environments.data)
      setLoadData(false)
    }
  }, [environments.data])

  useEffect(() => {
    fetchEnvironmentsByProjectId()
    setLoadData(true)
  }, [])

  return (
    <ListTable
      columns={columns}
      data={tableData}
      buttons
      loading={loadData}
      color={getColor('environment')}
      hoverColor={getColor('lightEnvironment')}
    />
  )
}

export default memo(EnvironmentSummary)
