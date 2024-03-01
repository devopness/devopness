import React from 'react'
import type { Column, CellProps } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'

import Button, { ButtonType } from '../../../../components/Button'
import Table from '../../../../components/Table'
import CellWrapper from '../../../../components/Table/CellWrapper'
import { getImageAssetURLFor } from '../../../../helpers/assets'
import { getColor } from '../../../../helpers/theme'
import TableWrapper from 'src/common/TableWrapper'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useSourceProviders } from 'src/services/hooks/sourceProviders'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'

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
    color: getColor('tailwind.purple.500'),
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

function SourceProviders() {
  const { navigate } = useLocation()

  const { pagination, currentPage, setPageCount } = usePagination()

  const {
    data: sourceProviders,
    pageCount,
    isLoading,
  } = useBreadcrumbState(
    useSourceProviders({
      page: currentPage || 1,
      options: {
        onSuccess: ({ pageCount }) => {
          setPageCount(pageCount)
        },
      },
    })
  )
  const columns: Column<SourceProviderData>[] = [
    {
      accessor: 'provider_user_nickname',
      Header: 'Account',
      Cell: (data) => (
        <CellWrapper
          iconBackgroundColor={getColor('tailwind.gray.600')}
          icon="gitBranch"
          value={data.value}
        />
      ),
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

  return (
    <TableWrapper
      isLoading={isLoading}
      isEmpty={!sourceProviders?.length}
      emptyData={{
        image: EMPTY_SOURCE_PROVIDERS,
      }}
      paginationData={{
        pageCount: pageCount || 0,
        paginationProps: pagination,
      }}
    >
      <Table<SourceProviderData>
        columns={columns}
        data={sourceProviders}
        hoverColor={getColor('lightProvider')}
      />
    </TableWrapper>
  )
}

export default SourceProviders
