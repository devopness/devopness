import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'

import empty_network_rules from 'assets/images/network_rules_module.svg'

import { useNetwork } from 'app/redux/network'

import ListTable from 'app/components/core/ListTable'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import Tooltip from 'app/components/core/Tooltip'
import Button from '../../../components/Buttons'

import { getColor } from 'app/helpers/theme'

import { ActionsContainer } from './styled'

const Network = () => {
  const [loadData, setLoadData] = useState(true)
  const [tableData, setTableData] = useState([])

  const { network, fetchNetworkRulesByProjectId } = useNetwork()

  const actions = data => {
    const { row } = data

    return (
      <ActionsContainer key={row.id} >
        <Button
          type='button'
          typeSize={'medium'}
          buttonType='outlinedSecondary'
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

  const setTooltipOfText = (value) => (<>
    <Tooltip title={value} onlyWithEllipsisPoints>{value}</Tooltip>
  </>)

  const columns = [
    {
      accessor: 'name',
      Header: 'Name',
      Cell: data => (
        <>
          <FirstCell
            icon={'security'}
            value={setTooltipOfText(data.value)}
            color={getColor('network')}
          />
        </>
      )
    },
    { accessor: 'port_from', Header: 'Port', Cell: data => setTooltipOfText(data.value) },
    { accessor: 'ip_address_from', Header: 'From IP Address', Cell: data => setTooltipOfText(data.value) },
    { accessor: 'protocol', Header: 'Protocolo', Cell: data => setTooltipOfText(data.value) },
    { accessor: 'actions', Header: '', Cell: data => actions(data) },
  ]

  useEffect(() => {
    setTableData(network.data)
    setLoadData(false)
  }, [network.data])

  useEffect(() => {
    fetchNetworkRulesByProjectId()
    setLoadData(true)
  }, [])

  return (
    <>
      <ListTable
        columns={columns}
        data={tableData || []}
        color={getColor('network')}
        hoverColor={getColor('lightNetwork')}
        loading={loadData}
        skeletonImage={empty_network_rules}
        buttons
      />
    </>
  )
}

export default Network
