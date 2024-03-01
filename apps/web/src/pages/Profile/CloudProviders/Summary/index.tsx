import React, { Fragment } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'

import EMPTY_CLOUD_PROVIDERS from 'src/assets/images/empty_cloudproviders.svg'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useCloudProviders } from 'src/services/hooks/cloudProviders'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'

interface CloudProviderData extends SdkModels.Credential {
  actions?: any
}

const setTooltipOfText = (value: any) => (
  <Tooltip
    title={value}
    enableOnlyWithEllipsisPoints
  >
    {value}
  </Tooltip>
)

function CloudProvidersSummary() {
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    data: credentials,
    pageCount,
    isLoading,
  } = useBreadcrumbState(
    useCloudProviders({
      page: currentPage ?? undefined,
      options: {
        onSuccess: ({ pageCount }) => {
          setPageCount(pageCount)
        },
      },
    })
  )

  const columns: Column<CloudProviderData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data) => (
        <CellWrapper
          iconBackgroundColor={getColor('tailwind.gray.600')}
          icon="cloudServer"
          value={setTooltipOfText(data.row.original.name)}
        />
      ),
    },
    {
      accessor: 'cloud_provider',
      Header: 'Provider',
      Cell: (data) =>
        data.value ? (
          <CellWrapper
            icon={data.row.original.cloud_provider?.code as IconType}
            value={data.value.name}
          />
        ) : (
          <Fragment>-</Fragment>
        ),
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data) => (
        <ActionsContainer>
          <Button
            typeSize="medium"
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() =>
              navigate(`/profile/cloud-providers/${data.row.original.id}`)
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
      isEmpty={!credentials.length}
      emptyData={{
        image: EMPTY_CLOUD_PROVIDERS,
      }}
      paginationData={{
        pageCount: pageCount || 0,
        paginationProps: pagination,
      }}
    >
      <Table<CloudProviderData>
        columns={columns}
        data={credentials}
        hoverColor={getColor('lightProvider')}
      />
    </TableWrapper>
  )
}

export default CloudProvidersSummary
