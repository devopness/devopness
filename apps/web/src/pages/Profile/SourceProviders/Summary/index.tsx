import React, { useState, useEffect, useMemo } from 'react'
import type { Column, CellProps } from 'react-table'
import { Cell } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'

import Button, { ButtonType } from '../../../../components/Button'
import Table from '../../../../components/Table'
import CellWrapper from '../../../../components/Table/CellWrapper'
import { getImageAssetURLFor } from '../../../../helpers/assets'
import { getColor } from '../../../../helpers/theme'
import { useSourceProviders } from '../../../../redux/source-providers'
import { ActionsContainer } from './styled'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useSourceProvidersSwr from 'src/services/hooks/sourceProviders'

const EMPTY_SOURCE_PROVIDERS = getImageAssetURLFor(
  'source_providers_module.svg'
)

interface SourceProviderData extends SdkModels.SourceProvider {
  actions?: any
}

const handleColorsAndIconToProvider = (data: CellProps<SourceProviderData>) => {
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
  const [
    tableData,
    setTableData,
  ] = useState<SourceProviderData[]>([])
  const { navigate } = useLocation()

  const { fetchProviderLink } = useSourceProviders()
  const { pagination, currentPage, setPageCount } = usePagination()

  const { sourceProviders, isLoading } = useBreadcrumbState(
    useSourceProvidersSwr(currentPage || 1)
  )
  const columns: Column<SourceProviderData>[] = [
    {
      accessor: 'provider_user_nickname',
      Header: 'Account',
      Cell: (data) => {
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
      Cell: (data) => {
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
      Cell: (data) => (
        <ActionsContainer key={data.row.id}>
          <Button
            typeSize="medium"
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() =>
              navigate(`/profile/source-providers/${data.row.original.id}`)
            }
          >
            Details
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    if (sourceProviders?.data) {
      setTableData(sourceProviders?.data)
    }
  }, [
    sourceProviders?.data,
  ])

  useEffect(() => {
    if (sourceProviders?.pageCount) {
      setPageCount(sourceProviders?.pageCount)
    }
  }, [
    sourceProviders?.pageCount,
  ])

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
