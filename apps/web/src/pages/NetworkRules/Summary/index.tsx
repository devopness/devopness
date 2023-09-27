import React, { useEffect, useState } from 'react'
import type { Column } from 'react-table'
import { Cell } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'

import Button, { ButtonType } from '../../../components/Button'
import Table from '../../../components/Table'
import CellWrapper from '../../../components/Table/CellWrapper'
import Tooltip from '../../../components/Tooltip'
import { getImageAssetURLFor } from '../../../helpers/assets'
import { getColor } from '../../../helpers/theme'
import { ActionsContainer } from './styled'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useNetworkRules from 'src/services/hooks/networkRules'

const EMPTY_NETWORK_RULES = getImageAssetURLFor('network_rules_module.svg')

interface NetworkRuleData extends SdkModels.NetworkRule {
  actions?: any
}

interface NetworkRuleProps extends RouteComponentProps {
  environmentId: string
}

const setTooltipOfText = (value: string) => (
  <Tooltip
    title={value}
    enableOnlyWithEllipsisPoints
  >
    {value}
  </Tooltip>
)

const NetworkRule = ({ uri, path, environmentId }: NetworkRuleProps) => {
  const [
    tableData,
    setTableData,
  ] = useState<NetworkRuleData[]>([])
  const { navigate } = useLocation()
  const { pagination, currentPage, setPageCount } = usePagination()
  const { networkRules, isLoading } = useBreadcrumbState(
    useNetworkRules(parseInt(environmentId), currentPage)
  )

  const columns: Column<NetworkRuleData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data) => (
        <CellWrapper
          icon="security"
          iconBackgroundColor={getColor('networkRule')}
          value={setTooltipOfText(data.row.original.name)}
        />
      ),
    },
    { accessor: 'port_from', Header: 'Port' },
    { accessor: 'ip_address_from', Header: 'From IP Address' },
    { accessor: 'protocol', Header: 'Protocol' },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data) => (
        <ActionsContainer key={data.row.id}>
          <Button
            type="button"
            typeSize="medium"
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => navigate(`${uri}${path}${data.row.original.id}/`)}
          >
            Details
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    if (Array.isArray(networkRules?.data)) {
      setTableData(networkRules?.data)
    }
  }, [
    networkRules?.data,
  ])

  useEffect(() => {
    if (networkRules?.pageCount) {
      setPageCount(networkRules?.pageCount)
    }
  }, [
    networkRules?.pageCount,
  ])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.network_rules}
      isEmpty={!tableData?.length}
      paginationData={{
        pageCount: networkRules?.pageCount || 0,
        paginationProps: pagination,
      }}
      emptyData={{
        image: EMPTY_NETWORK_RULES,
      }}
    >
      <Table<NetworkRuleData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightNetworkRule')}
      />
    </TableWrapper>
  )
}

export default NetworkRule
