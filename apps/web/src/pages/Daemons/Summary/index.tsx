import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { Column, Cell } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import Button, { ButtonType } from '../../../components/Button'
import Table from '../../../components/Table'
import CellWrapper from '../../../components/Table/CellWrapper'
import Tooltip from '../../../components/Tooltip'

import { useDaemons } from '../../../app/redux/daemons'

import { getColor } from '../../../helpers/theme'

import { ActionsContainer, ButtonLink } from './styled'
import { getImageAssetURLFor } from '../../../helpers/assets'

const EMPTY_DAEMONS = getImageAssetURLFor('daemons_module.svg')

interface DaemonProps extends SdkModels.Daemon {
  actions?: any;
}

const DaemonsSummary = () => {
  const [tableData, setTableData] = useState<DaemonProps[]>([])

  const {
    daemons,
    fetchDaemonsByProjectId,
    resetDaemonsData
  } = useDaemons()

  const setTooltipOfText = (value: any) => (
    <Tooltip title={value} enableOnlyWithEllipsisPoints>
      {value}
    </Tooltip>
  )

  const setColumnWithIcon = ({ color, icon, value }: Record<string, any>) => {
    return (
      <CellWrapper
        icon={icon}
        iconBackgroundColor={color}
        value={
          <Tooltip title={value?.application?.name} enableOnlyWithEllipsisPoints>
            <ButtonLink
              onClick={() => navigate(`../applications/${value.application?.id}/`)}>
              {value.application?.name}
            </ButtonLink>
          </Tooltip>
        }
      />
    )
  }

  const columns: Column<DaemonProps>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: Cell<DaemonProps>) => <CellWrapper
        iconBackgroundColor={getColor('daemon')}
        icon='eye2Line'
        value={setTooltipOfText(data.value)}
      />
    },
    {
      accessor: 'command',
      Header: 'Command',
      Cell: (data: Cell<DaemonProps>) => setTooltipOfText(data.value)
    },
    {
      accessor: 'run_as_user',
      Header: 'Run as',
      Cell: (data: Cell<DaemonProps>) => setTooltipOfText(data.value)
    },
    {
      accessor: 'application',
      Header: 'Required By',
      Cell: (data: Cell<DaemonProps>) => {
        const value = data.row.original
        const columnWithIconData = {
          color: getColor('applications'),
          icon: 'devices',
          value
        }

        return setColumnWithIcon(columnWithIconData)
      }
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<DaemonProps>) => (
        <ActionsContainer key={data.row.id} >
          <Button
            type='button'
            typeSize='medium'
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => navigate(`${data.row.original.id}/`)}
          >
            Details
          </Button>
          <Button
            type='button'
            typeSize='medium'
            onClick={() => navigate(`${data.row.original.id}/sync/`)}
          >
            Servers
          </Button>
        </ActionsContainer>
      )
    }
  ]

  useEffect(() => {
    if (daemons.data) {
      setTableData(daemons.data)
    }
  }, [daemons.data])

  useEffect(() => {
    fetchDaemonsByProjectId()

    return () => {
      resetDaemonsData()
    }
  }, [])

  return (
    <Table<DaemonProps>
      columns={columns}
      data={tableData}
      loading={daemons.loading}
      hoverColor={getColor('lightDaemon')}
      skeletonImage={EMPTY_DAEMONS}
      buttonLoadingEffect
    />
  )
}

export default DaemonsSummary
