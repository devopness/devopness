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
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useSubnets } from 'src/services/hooks/subnet/subnetList'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'

const EMPTY_NETWORK_RULES = getImageAssetURLFor('network_rules_module.svg')

interface SubnetProps extends RouteComponentProps {
  environmentId: string
  projectId: string
  networkId: string
}

type SubnetData = {
  zone: string
  cidr_block: string
  actions: string
} & SdkModels.SubnetRelation

function SubnetSummary({ networkId, projectId, environmentId }: SubnetProps) {
  const { pagination, currentPage } = usePagination()
  const { data: subnets, isLoading } = useSubnets(int(networkId), currentPage)
  const { navigate } = useLocation()

  const columns: Column<SubnetData>[] = [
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
      accessor: 'type',
      Header: 'Type',
      Cell: ({ row }) => <CellWrapper value={row.original.type} />,
    },
    {
      accessor: 'zone',
      Header: 'Region/Zone',
      Cell: ({ row }) => (
        <>
          {('zone' in row.original?.provision_input?.settings &&
            row.original?.provision_input?.settings?.zone) ||
            ('region' in row.original?.provision_input?.settings &&
              row.original?.provision_input?.settings?.region) ||
            EMPTY_CONTENT}
        </>
      ),
    },
    {
      accessor: 'cidr_block',
      Header: 'CIDR Block',
      Cell: ({ row }) => (
        <CopyToClipboard index={`command${row.index}`}>
          {row.original.provision_input.settings.cidr_block}
        </CopyToClipboard>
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
                  String(row.original.network_id),
                  'subnets',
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
      loadingTableCells={loadingTableCells.subnets}
      isEmpty={!subnets?.data?.length}
      paginationData={{
        pageCount: subnets?.pageCount || 0,
        paginationProps: pagination,
      }}
      emptyData={{
        image: EMPTY_NETWORK_RULES,
      }}
    >
      <Table<SubnetData>
        columns={columns}
        data={subnets?.data as SubnetData[]}
        hoverColor={getColor('lightNetwork')}
      />
    </TableWrapper>
  )
}

export { SubnetSummary }
