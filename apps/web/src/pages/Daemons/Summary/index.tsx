import React, { Fragment, useEffect, useState } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'
import Link from 'src/components/Link'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useDaemonList } from 'src/services/hooks/daemon/daemonList'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'

const EMPTY_DAEMONS = getImageAssetURLFor('daemons_module.svg')

interface DaemonData extends SdkModels.DaemonRelation {
  actions?: any
}

interface DaemonProps {
  projectId: number
  environmentId: number
}

const setTooltipOfText = (value: any) => (
  <Tooltip
    title={value}
    enableOnlyWithEllipsisPoints
  >
    {value}
  </Tooltip>
)

function DaemonsSummary({ projectId, environmentId }: DaemonProps) {
  const [
    tableData,
    setTableData,
  ] = useState<DaemonData[]>([])
  const { navigate } = useLocation()
  const { pagination, currentPage } = usePagination()

  const { daemonList, isLoading, pageCount } = useBreadcrumbState(
    useDaemonList(environmentId, currentPage!)
  )

  const columns: Column<DaemonData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data) => (
        <CellWrapper
          iconBackgroundColor={getColor('tailwind.cyan.950')}
          icon="eye2Line"
          value={setTooltipOfText(data.row.original.name)}
        />
      ),
    },
    {
      accessor: 'command',
      Header: 'Command',
      Cell: (data) => (
        <CopyToClipboard index={`command${data.row.index}`}>
          {setTooltipOfText(data.row.original.command)}
        </CopyToClipboard>
      ),
    },
    {
      accessor: 'run_as_user',
      Header: 'Run as',
      Cell: (data) => setTooltipOfText(data.row.original.run_as_user),
    },
    {
      accessor: 'application',
      Header: 'Required By',
      Cell: (data) => {
        const application = data.row.original.application

        if (application) {
          return (
            <CellWrapper
              icon="devices"
              iconBackgroundColor={getColor('tailwind.purple.500')}
              value={
                <Tooltip
                  title={application.name}
                  enableOnlyWithEllipsisPoints
                >
                  <Link
                    isExternalUrl={false}
                    to={`../applications/${application.id}/`}
                  >
                    {application.name}
                  </Link>
                </Tooltip>
              }
            />
          )
        }

        return <Fragment>-</Fragment>
      },
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data) => (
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
    if (Array.isArray(daemonList)) {
      setTableData(daemonList)
    }
  }, [
    daemonList,
  ])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.daemons}
      isEmpty={!tableData?.length}
      paginationData={{
        paginationProps: pagination,
        pageCount: pageCount!,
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
