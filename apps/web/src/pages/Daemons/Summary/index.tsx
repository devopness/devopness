import React, { useEffect, useState } from 'react'
import { Column, Cell } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import Button, { ButtonType } from 'src/components/Button'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'

import { useDaemons } from 'src/app/redux/daemons'

import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'
import useLocation from 'src/hooks/useLocation'

import { ActionsContainer, ButtonLink } from './styled'

const EMPTY_DAEMONS = getImageAssetURLFor('daemons_module.svg')

interface DaemonData extends SdkModels.Daemon {
  actions?: any
}

interface DaemonProps {
  projectId: number
  environmentId: number
}

const setTooltipOfText = (value: any) => (
  <Tooltip title={value} enableOnlyWithEllipsisPoints>
    {value}
  </Tooltip>
)

const DaemonsSummary = ({ projectId, environmentId }: DaemonProps) => {
  const [tableData, setTableData] = useState<DaemonData[]>([])
  const { navigate } = useLocation()
  const { daemons } = useDaemons()

  const columns: Column<DaemonData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: Cell<DaemonData>) => (
        <CellWrapper
          iconBackgroundColor={getColor('daemon')}
          icon="eye2Line"
          value={setTooltipOfText(data.row.original.name)}
        />
      ),
    },
    {
      accessor: 'command',
      Header: 'Command',
      Cell: (data: Cell<DaemonData>) =>
        setTooltipOfText(data.row.original.command),
    },
    {
      accessor: 'run_as_user',
      Header: 'Run as',
      Cell: (data: Cell<DaemonData>) =>
        setTooltipOfText(data.row.original.run_as_user),
    },
    {
      accessor: 'application',
      Header: 'Required By',
      Cell: (data: Cell<DaemonData>) => {
        const application = data.row.original.application

        if (application) {
          return (
            <CellWrapper
              icon="devices"
              iconBackgroundColor={getColor('applications')}
              value={
                <Tooltip title={application.name} enableOnlyWithEllipsisPoints>
                  <ButtonLink
                    onClick={() =>
                      navigate(`../applications/${application.id}/`)
                    }
                  >
                    {application.name}
                  </ButtonLink>
                </Tooltip>
              }
            />
          )
        }
        return '—'
      },
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<DaemonData>) => (
        <ActionsContainer key={data.row.id}>
          <Button
            type="button"
            typeSize="medium"
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => {
              navigate(
                `/projects/${projectId}/environments/${environmentId}/daemons/${data.row.original.id}/`
              )
            }}
          >
            Details
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    if (Array.isArray(daemons.data)) {
      setTableData(daemons.data)
    }
  }, [daemons.data])

  return (
    <Table<DaemonData>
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
