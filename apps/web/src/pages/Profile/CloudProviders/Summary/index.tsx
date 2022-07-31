import React, { useEffect, useState, useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Cell, Column } from 'react-table'

import Table from 'src/components/Table'
import { getColor } from 'src/helpers/theme'
import useCredentials from 'src/services/hooks/credentials'
import Button, { ButtonType } from 'src/components/Button'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'

import TableWrapper from 'src/common/TableWrapper'

import EMPTY_CLOUD_PROVIDERS from 'src/assets/images/empty_cloudproviders.svg'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import { ActionsContainer } from './styled'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'

interface CloudProviderData extends SdkModels.Credential {
  actions?: any
}

const setTooltipOfText = (value: any) => (
  <Tooltip title={value} enableOnlyWithEllipsisPoints>
    {value}
  </Tooltip>
)

const CloudProvidersSummary = () => {
  const [tableData, setTableData] = useState<CloudProviderData[]>([])
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()
  const { credentials, isLoading } = useBreadcrumbState(useCredentials(currentPage || 1))

  const columns: Column<CloudProviderData>[] = useMemo(
    () => [
      {
        accessor: 'name',
        Header: 'Name',
        Cell: (data: Cell<CloudProviderData>) => (
          <CellWrapper
            iconBackgroundColor={getColor('gray40')}
            icon="cloudServer"
            value={setTooltipOfText(data.row.original.name)}
          />
        ),
      },
      {
        accessor: 'provider',
        Header: 'Provider',
        Cell: (data: Cell<CloudProviderData>) => (
          <CellWrapper icon={data.row.original.provider?.code} value={data.value.name} />
        ),
      },
      {
        accessor: 'actions',
        Header: '',
        Cell: (data: Cell<CloudProviderData>) => (
          <ActionsContainer>
            <Button
              typeSize="medium"
              buttonType={ButtonType.OutlinedSecondary}
              onClick={() => navigate(`/profile/cloud-providers/${data.row.original.id}`)}
            >
              Details
            </Button>
          </ActionsContainer>
        ),
      },
    ],
    [navigate]
  )

  useEffect(() => {
    if (credentials?.data !== null) {
      setTableData(credentials?.data)
    }
  }, [credentials?.data])

  useEffect(() => {
    if (credentials?.pageCount) {
      setPageCount(credentials?.pageCount)
    }
  }, [credentials?.pageCount])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.cloud_providers}
      isEmpty={!credentials?.data.length}
      emptyData={{
        image: EMPTY_CLOUD_PROVIDERS,
      }}
      paginationData={{
        pageCount: credentials?.pageCount || 0,
        paginationProps: pagination,
      }}
    >
      <Table<CloudProviderData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightProvider')}
      />
    </TableWrapper>
  )
}

export default CloudProvidersSummary
