import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { Column, Cell } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import Table from '../../../components/Table'
import CellWrapper from '../../../components/Table/CellWrapper'
import Tooltip from '../../../components/Tooltip'
import Button, { ButtonType } from '../../../components/Button'

import emptyNetworkRules from 'assets/images/network_rules_module.svg'

import { useNetwork } from '../../../redux/network'
import { getColor } from '../../../helpers/theme'

import { ActionsContainer } from './styled'

interface NetworkRuleData extends SdkModels.NetworkRule {
  actions?: any;
}

const NetworkRule = () => {
  const [tableData, setTableData] = useState<NetworkRuleData[]>([])

  const {
    network,
    fetchNetworkRulesByProjectId,
    resetNetworkData
  } = useNetwork()

  const setTooltipOfText = (value: any) => (
    <Tooltip title={value} enableOnlyWithEllipsisPoints>{value}</Tooltip>
  )

  const columns: Column<NetworkRuleData>[] = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: Cell<NetworkRuleData>) => (
        <CellWrapper
          icon='security'
          iconBackgroundColor={getColor('network')}
          value={setTooltipOfText(data.value)}
        />
      )
    },
    {
      accessor: 'port_from',
      Header: 'Port',
      Cell: (data: Cell<NetworkRuleData>) => setTooltipOfText(data.value)
    },
    {
      accessor: 'ip_address_from',
      Header: 'From IP Address',
      Cell: (data: Cell<NetworkRuleData>) => setTooltipOfText(data.value)
    },
    {
      accessor: 'protocol',
      Header: 'Protocolo',
      Cell: (data: Cell<NetworkRuleData>) => setTooltipOfText(data.value)
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<NetworkRuleData>) => (
        <ActionsContainer key={data.row.id} >
          <Button
            type='button'
            typeSize='medium'
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => navigate(`${data.row.original.id}/`)}
          >
            Details
          </Button>
          <Button
            type='button'
            typeSize='medium'
            onClick={() => navigate(`${data.row.original.id}/sync/`)}
          >
            Servers
          </Button>
        </ActionsContainer>
      )
    },
  ]

  useEffect(() => {
    if (network.data) {
      setTableData(network.data)
    }
  }, [network.data])

  useEffect(() => {
    fetchNetworkRulesByProjectId()
    return () => {
      resetNetworkData()
    }
  }, [])

  return (
    <Table<NetworkRuleData>
      columns={columns}
      data={tableData}
      hoverColor={getColor('lightNetwork')}
      loading={network.loading}
      skeletonImage={emptyNetworkRules}
      buttonLoadingEffect
    />
  )
}

export default NetworkRule
