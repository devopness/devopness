import React, { useEffect, useState } from 'react'
import type { Column } from 'react-table'

import type { SdkModels } from '@devopness/sdk-js'
import type { RouteComponentProps } from '@reach/router'
import { capitalize } from 'lodash'

import Button, { ButtonType } from '../../../components/Button'
import Table from '../../../components/Table'
import CellWrapper from '../../../components/Table/CellWrapper'
import Tooltip from '../../../components/Tooltip'
import { getImageAssetURLFor } from '../../../helpers/assets'
import { getColor } from '../../../helpers/theme'
import { textDefinitions } from '../text-definitions'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import useNetworkRules from 'src/services/hooks/networkRules'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'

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

function NetworkRule({ uri, path, environmentId }: NetworkRuleProps) {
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
      Header: textDefinitions.name.label,
      Cell: (data) => (
        <CellWrapper
          icon="security"
          iconBackgroundColor={getColor('tailwind.orange.500')}
          value={setTooltipOfText(data.row.original.name)}
        />
      ),
    },
    { accessor: 'port', Header: textDefinitions.port.label },
    { accessor: 'cidr_block', Header: textDefinitions.cidrBlock.label },
    {
      accessor: 'protocol',
      Header: textDefinitions.protocol.label,
      Cell: (data) => (
        // This validation is because the API returns 'any' and 'any' should be transformed to 'Any', once 'tcp' and 'udp' should be transformed to 'TCP' and 'UDP'
        // TODO: Once API implement human_readable_protocol, this validation should be removed
        <CellWrapper
          value={
            data.row.original.protocol === 'any'
              ? capitalize(data.row.original.protocol)
              : data.row.original.protocol.toLocaleUpperCase()
          }
        />
      ),
    },
    {
      accessor: 'direction',
      Header: textDefinitions.direction.label,
      Cell: (data) => (
        <CellWrapper value={capitalize(data.row.original.direction)} />
      ),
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
