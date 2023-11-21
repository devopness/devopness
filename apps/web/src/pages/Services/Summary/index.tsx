import React, { Fragment, useEffect, useState } from 'react'
import type { Column } from 'react-table'
import { Cell } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useServices from 'src/services/hooks/services'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'

const EMPTY_SERVICES = getImageAssetURLFor('services_module.svg')

interface ServiceData extends SdkModels.Service {
  actions?: any
}

interface ServiceProps {
  projectId: number
  environmentId: number
}

function Services({ projectId, environmentId }: ServiceProps) {
  const [
    tableData,
    setTableData,
  ] = useState<ServiceData[]>([])
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()
  const { services, isLoading } = useBreadcrumbState(
    useServices(environmentId, currentPage)
  )

  const columns: Column<ServiceData>[] = [
    {
      accessor: 'type_human_readable',
      Header: 'Service',
      Cell: (data) => (
        <CellWrapper
          icon="fillGearFill"
          value={
            <Tooltip
              title={data.row.original.name}
              enableOnlyWithEllipsisPoints
            >
              {data.row.original.name}
            </Tooltip>
          }
          iconBackgroundColor={getColor('tailwind.brown.400')}
        />
      ),
    },
    {
      accessor: 'version',
      Header: 'Version',
      Cell: (data) => <Fragment>{data.row.original.version || '—'}</Fragment>,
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
                `/projects/${projectId}/environments/${environmentId}/services/${data.row.original.id}/`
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
    if (Array.isArray(services?.data)) {
      setTableData(services?.data)
    }
  }, [
    services?.data,
  ])

  useEffect(() => {
    if (services?.pageCount) {
      setPageCount(services?.pageCount)
    }
  }, [
    services?.pageCount,
  ])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.services}
      isEmpty={!tableData?.length}
      emptyData={{
        image: EMPTY_SERVICES,
      }}
      paginationData={{
        pageCount: services?.pageCount || 0,
        paginationProps: pagination,
      }}
    >
      <Table<ServiceData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightService')}
      />
    </TableWrapper>
  )
}

export default Services
