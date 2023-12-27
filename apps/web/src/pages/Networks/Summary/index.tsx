import React from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'
import path from 'path'

import Button, { ButtonType } from '../../../components/Button'
import Table from '../../../components/Table'
import { getImageAssetURLFor } from '../../../helpers/assets'
import { getColor } from '../../../helpers/theme'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import CopyToClipboard from 'src/components/CopyToClipboard'
import CellWrapper from 'src/components/Table/CellWrapper'
import { EMPTY_CONTENT } from 'src/constants/content'
import type { IconType } from 'src/helpers/iconLoader'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useNetworks } from 'src/services/hooks/network/networkList'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'

const EMPTY_NETWORK_RULES = getImageAssetURLFor('network_rules_module.svg')

interface NetworkProps extends RouteComponentProps {
  environmentId: string
  projectId: string
}

type NetworkData = {
  region: string
  cidr_block: string
  actions: string
} & SdkModels.NetworkRelation

function NetworkRule({ environmentId, projectId }: NetworkProps) {
  const { pagination, currentPage } = usePagination()
  const { data: networks, isLoading } = useNetworks(
    int(environmentId),
    currentPage
  )
  const { navigate } = useLocation()

  const columns: Column<NetworkData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: ({ row }) => (
        <CellWrapper
          icon="network"
          iconSize={18}
          iconBackgroundColor={getColor('tailwind.cyan.350')}
          value={row.original.name}
        />
      ),
    },
    {
      accessor: 'provider_name_human_readable',
      Header: 'Cloud Provider',
      Cell: ({ row }) => (
        <CellWrapper
          icon={row.original.provider_name as IconType}
          iconSize={16}
          value={row.original.provider_name_human_readable}
        />
      ),
    },
    {
      accessor: 'region',
      Header: 'Region',
      Cell: ({ row }) => <>{row.original.provision_input.settings.region}</>,
    },
    {
      accessor: 'cidr_block',
      Header: 'CIDR Block',
      Cell: ({ row }) =>
        'cidr_block' in row.original.provision_input.settings ? (
          <CopyToClipboard index={`command${row.index}`}>
            {row.original.provision_input.settings.cidr_block}
          </CopyToClipboard>
        ) : (
          EMPTY_CONTENT
        ),
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: ({ row }) => (
        <ActionsContainer key={row.id}>
          <Button
            type="button"
            typeSize="medium"
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() =>
              navigate(
                path.join(
                  '/projects',
                  projectId,
                  'environments',
                  environmentId,
                  'networks',
                  String(row.original.id)
                )
              )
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
      loadingTableCells={loadingTableCells.networks}
      isEmpty={!networks?.data?.length}
      paginationData={{
        pageCount: networks?.pageCount || 0,
        paginationProps: pagination,
      }}
      emptyData={{
        image: EMPTY_NETWORK_RULES,
      }}
    >
      <Table<NetworkData>
        columns={columns}
        data={networks?.data as NetworkData[]}
        hoverColor={getColor('lightNetwork')}
      />
    </TableWrapper>
  )
}

// eslint-disable-next-line import/no-default-export -- Needs to be default export for React.lazy
export default NetworkRule
