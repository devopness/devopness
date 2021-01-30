import React, { useEffect, useState, memo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Column, Cell } from 'react-table'
import { navigate } from '@reach/router'
import moment from 'moment'

import Table from '../../../components/Table'
import CellWrapper from '../../../components/Table/CellWrapper'
import Button, { ButtonType } from '../../../components/Button'
import Tooltip from '../../../components/Tooltip'

import { useEnvironments } from '../../../redux/environments'

import { getColor } from '../../../helpers/theme'

import {
  ActionsContainer,
  CircleText,
  BoxList,
  BoxItem
} from './styled'

interface EnvironmentData extends SdkModels.Environment {
  actions?: any;
}

const EnvironmentSummary = () => {
  const [tableData, setTableData] = useState<EnvironmentData[]>([])

  const {
    environments,
    fetchEnvironmentsByProjectId
  } = useEnvironments()

  const setTooltipOfText = (value: any) => (
    <Tooltip title={value} enableOnlyWithEllipsisPoints>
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
        disableHover={!listItems.length}
        styles={{
          backgroundColor: getColor('server'),
          color: getColor('white'),
        }}
      >
        <CircleText>{listItems.length}</CircleText>
      </Tooltip>
    )
  }

  const columns: Column<EnvironmentData>[] = [
    {
      accessor: 'type',
      Header: 'Type',
      Cell: (data: Cell<EnvironmentData>) => (<CellWrapper
        icon='cubes'
        iconBackgroundColor={getColor('environment')}
        value={setTooltipOfText(data.value)}
      />)
    },
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: Cell<EnvironmentData>) => setTooltipOfText(data.value)
    },
    {
      accessor: 'created_at',
      Header: 'Create date',
      Cell: (data: Cell<EnvironmentData>) => setTooltipOfText(moment(data.value).format('DD MMM YYYY, HH:mm a'))
    },
    {
      accessor: 'servers',
      Header: 'Servers',
      Cell: (data: Cell<EnvironmentData>) => {
        const listServers: SdkModels.Server[] = data.value || []

        const listItems = listServers.map((server) => (`${server.hostname} [Self-hosting]`))

        return setCustomTooltip(listItems)
      }
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<EnvironmentData>) => (
        <ActionsContainer key={data.row.id} >
          <Button
            type='button'
            typeSize={'medium'}
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => navigate(`${data.row.original.id}/`)}
          >
            Details
          </Button>

          <Button
            type='button'
            typeSize={'medium'}
            onClick={() => navigate(`${data.row.original.id}/link-servers/`)}
          >
            LINK SERVERS
          </Button>
        </ActionsContainer>
      )
    },
  ]

  useEffect(() => {
    if (environments.data) {
      setTableData(environments.data)
    }
  }, [environments.data])

  useEffect(() => {
    fetchEnvironmentsByProjectId()
  }, [])

  return (
    <Table<EnvironmentData>
      columns={columns}
      data={tableData}
      loading={environments.loading}
      hoverColor={getColor('lightEnvironment')}
      buttonLoadingEffect
    />
  )
}

export default memo(EnvironmentSummary)
