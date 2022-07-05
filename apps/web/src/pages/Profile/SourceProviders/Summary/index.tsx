import React, { useState, useEffect, useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Column, Cell } from 'react-table'

import { useSourceProviders } from '../../../../redux/source-providers'
import useSourceProvidersSwr from 'src/services/hooks/sourceProviders'

import Table from '../../../../components/Table'
import CellWrapper from '../../../../components/Table/CellWrapper'
import Button, { ButtonType } from '../../../../components/Button'

import TableWrapper from 'src/common/TableWrapper'

import loadingTableCells from 'src/assets/static/loadingTableCells'

import { getColor } from '../../../../helpers/theme'
import { getImageAssetURLFor } from '../../../../helpers/assets'

import useLocation from 'src/hooks/useLocation'

import { ActionsContainer } from './styled'
import usePagination from 'src/hooks/usePagination'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'

const EMPTY_SOURCE_PROVIDERS = getImageAssetURLFor(
  'source_providers_module.svg'
)

interface SourceProviderData extends SdkModels.SourceProvider {
  actions?: any
}

const handleColorsAndIconToProvider = (data: Cell<SourceProviderData>) => {
  const providerName = data.value.toLowerCase()
  const modelResponse = {
    icon: providerName,
    color: getColor('provider'),
  }

  switch (providerName) {
    case 'github':
      modelResponse.icon = 'github'
      modelResponse.color = getColor('transparent')
      break
    case 'gitlab':
      modelResponse.icon = 'gitlab'
      modelResponse.color = getColor('transparent')
      break
    case 'bitbucket':
      modelResponse.icon = 'bitbucket'
      modelResponse.color = getColor('transparent')
      break
  }

  return modelResponse
}

const SourceProviders = () => {
  const [tableData, setTableData] = useState<SourceProviderData[]>([])
  const { navigate } = useLocation()

  const { fetchProviderLink } = useSourceProviders()
  const { pagination, currentPage, setPageCount } = usePagination()

  const { sourceProviders, isLoading } = useBreadcrumbState(useSourceProvidersSwr(currentPage || 1))
  const columns: Column<SourceProviderData>[] = useMemo(
    () => [
      {
        accessor: 'provider_user_nickname',
        Header: 'Account',
        Cell: (data: Cell<SourceProviderData>) => {
          return (
            <CellWrapper
              iconBackgroundColor={getColor('gray40')}
              icon="gitBranch"
              value={data.value}
            />
          )
        },
      },
      {
        accessor: 'provider_human_readable',
        Header: 'Provider',
        Cell: (data: Cell<SourceProviderData>) => {
          const { color, icon } = handleColorsAndIconToProvider(data)
          return (
            <CellWrapper
              icon={icon}
              iconBackgroundColor={color}
              value={data.value}
            />
          )
        },
      },
      {
        accessor: 'actions',
        Header: '',
        Cell: (data: Cell<SourceProviderData>) => (
          <ActionsContainer key={data.row.id}>
            <Button
              typeSize="medium"
              buttonType={ButtonType.OutlinedSecondary}
              onClick={() => navigate(data.row.original.id.toString())}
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
    if (sourceProviders?.data) {
      setTableData(sourceProviders?.data)
    }
  }, [sourceProviders?.data])

  useEffect(() => {
    if (sourceProviders?.pageCount) {
      setPageCount(sourceProviders?.pageCount)
    }
  }, [sourceProviders?.pageCount])

  useEffect(() => {
    fetchProviderLink()
  }, [])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.source_providers}
      isEmpty={!sourceProviders?.data.length}
      emptyData={{
        image: EMPTY_SOURCE_PROVIDERS,
      }}
      paginationData={{
        pageCount: sourceProviders?.pageCount || 0,
        paginationProps: pagination,
      }}
    >
      <Table<SourceProviderData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightProvider')}
      />
    </TableWrapper>
  )
}

export default SourceProviders
