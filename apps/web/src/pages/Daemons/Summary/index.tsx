import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import empty_daemons from 'assets/images/daemons_module.svg'

import Button, { ButtonType } from '../../../components/Button'
import FirstCell from '../../../app/components/core/ListTable/FirstCell'
import ListTable from '../../../app/components/core/ListTable'
import Tooltip from '../../../app/components/core/Tooltip'

import { useDaemons } from '../../../app/redux/daemons'

import { getColor } from '../../../app/helpers/theme'

import { ActionsContainer, Link } from './styled'

const DaemonsSummary = () => {
  const [tableData, setTableData] = useState<SdkModels.Daemon[]>([])
  const [loadData, setLoadData] = useState(true)

  const { daemons, fetchDaemonsByProjectId } = useDaemons()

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

  const setColumnWithIcon = ({ color, icon, value }: Record<string, any>) => {
    return (
      <FirstCell
        color={color}
        icon={icon}
        value={
          <Tooltip
            title={value.application?.name}
            onlyWithEllipsisPoints
            styles={null}
            disabled={false}
            simpleText={false}
          >
            <Link
              to={`../applications/${value.application?.id}`}
              target='_blank'
            >
              {value.application?.name}
            </Link>
          </Tooltip>
        }
      />
    )
  }

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: any) => <FirstCell
        color={getColor('daemon')}
        icon={'eye2Line'}
        value={setTooltipOfText(data.value)}
      />
    },
    {
      accessor: 'command',
      Header: 'Command',
      Cell: (data: any) => setTooltipOfText(data.value)
    },
    {
      accessor: 'run_as_user',
      Header: 'Run as',
      Cell: (data: any) => setTooltipOfText(data.value)
    },
    {
      accessor: 'application',
      Header: 'Required By',
      Cell: (data: any) => {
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
      accessor: 'action',
      Header: '',
      Cell: (data: any) => actions(data)
    }
  ]

  const actions = (data: any) => (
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

  useEffect(() => {
    if (daemons.data) {
      setTableData(daemons.data)
      setLoadData(false)
    }
  }, [daemons.data])

  useEffect(() => {
    fetchDaemonsByProjectId()
    setLoadData(true)
  }, [])

  return (
    <ListTable
      columns={columns}
      data={tableData}
      loading={loadData}
      color={getColor('daemon')}
      hoverColor={getColor('lightDaemon')}
      skeletonImage={empty_daemons}
      buttons
    />
  )
}

export default DaemonsSummary
