import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import emptyNetworkRules from 'assets/images/network_rules_module.svg'

import { useNetwork } from '../../../redux/network'

import ListTable from '../../../app/components/core/ListTable'
import FirstCell from '../../../app/components/core/ListTable/FirstCell'
import Tooltip from '../../../app/components/core/Tooltip'
import Button, { ButtonType } from '../../../components/Button'

import { getColor } from '../../../app/helpers/theme'

import { ActionsContainer } from './styled'

const Network = () => {
  const [tableData, setTableData] = useState<SdkModels.NetworkRule[]>([])

  const {
    network,
    fetchNetworkRulesByProjectId,
    resetNetworkData
  } = useNetwork()

  const actions = (data: any) => {
    const { row } = data

    return (
      <ActionsContainer key={row.id} >
        <Button
          type='button'
          typeSize={'medium'}
          buttonType={ButtonType.OutlinedSecondary}
          onClick={() => navigate(`${row.original.id}/`)}
        >
          Details
        </Button>
        <Button
          type='button'
          typeSize={'medium'}
          onClick={() => navigate(`${row.original.id}/sync/`)}
        >
          Servers
        </Button>
      </ActionsContainer>
    )
  }

  const setTooltipOfText = (value: any) => (
    <Tooltip
      styles={{}}
      disabled={false}
      simpleText={false}
      title={value}
      onlyWithEllipsisPoints
    >{value}</Tooltip>
  )

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: (data: any) => (
        <FirstCell
          icon={'security'}
          value={setTooltipOfText(data.value)}
          color={getColor('network')}
        />
      )
    },
    { accessor: 'port_from', Header: 'Port', Cell: (data: any) => setTooltipOfText(data.value) },
    { accessor: 'ip_address_from', Header: 'From IP Address', Cell: (data: any) => setTooltipOfText(data.value) },
    { accessor: 'protocol', Header: 'Protocolo', Cell: (data: any) => setTooltipOfText(data.value) },
    { accessor: 'actions', Header: '', Cell: (data: any) => actions(data) },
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
    <>
      <ListTable
        columns={columns}
        data={tableData}
        color={getColor('network')}
        hoverColor={getColor('lightNetwork')}
        loading={network.loading}
        skeletonImage={emptyNetworkRules}
        buttons
      />
    </>
  )
}

export default Network
