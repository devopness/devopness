import React, { useEffect, useState } from 'react'
import { Column, Cell } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import Button, { ButtonType } from 'src/components/Button'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'

import TableWrapper from 'src/common/TableWrapper'

import loadingTableCells from 'src/assets/static/loadingTableCells'

import useDaemons from 'src/services/hooks/daemons'
import { getColor } from 'src/helpers/theme'
import { getImageAssetURLFor } from 'src/helpers/assets'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'

import { ActionsContainer } from './styled'

import Link from 'src/components/Link'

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
  const { pagination, currentPage, setPageCount } = usePagination()

  const { daemons, isLoading } = useBreadcrumbState(useDaemons(environmentId, currentPage))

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
                  <Link to={`../applications/${application.id}/`}>
                    {application.name}
                  </Link>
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
    if (Array.isArray(daemons?.data)) {
      setTableData(daemons?.data)
    }
  }, [daemons?.data])

  useEffect(() => {
    if (daemons?.pageCount) {
      setPageCount(daemons?.pageCount)
    }
  }, [daemons?.pageCount])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.daemons}
      isEmpty={!tableData?.length}
      paginationData={{
        pageCount: daemons?.pageCount || 0,
        paginationProps: pagination,
      }}
      emptyData={{
        image: EMPTY_DAEMONS,
      }}
    >
      <Table<DaemonData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightDaemon')}
      />
    </TableWrapper>
  )
}

export default DaemonsSummary
