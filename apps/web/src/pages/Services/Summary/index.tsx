import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import emptyServices from 'assets/images/services_module.svg'

import { useServices } from '../../../redux/services'

import ListTable from '../../../app/components/core/ListTable'
import FirstCell from '../../../app/components/core/ListTable/FirstCell'
import Tooltip from '../../../app/components/core/Tooltip'
import Button, { ButtonType } from '../../../components/Button'

import { useNotifications } from '../../../app/hooks/notification'
import { getColor } from '../../../app/helpers/theme'

import {
  ActionsContainer
} from './styled'

interface LoadingButton {
  type: string;
  id: number;
}

const Services = () => {
  const [loadData, setLoadData] = useState<boolean>(true)
  const [tableData, setTableData] = useState<SdkModels.Service[]>([])
  const [loadingButton, setLoadingButton] = useState<LoadingButton | null>(null)

  const { notifyWarning } = useNotifications()

  const {
    services,
    actions,
    fetchServicesByProjectId,
    resetServicesData,
    resetServiceActions,
  } = useServices()

  const handleTooltipOfText = (value: any, tooltipValue?: string, onlyWithEllipsisPoints = true) => (
    <Tooltip
      styles={{}}
      disabled={false}
      simpleText={false}
      title={tooltipValue || value}
      onlyWithEllipsisPoints={onlyWithEllipsisPoints}
    >{value}</Tooltip>
  )

  const tableActions = (data: any) => {
    const service: SdkModels.Service = data.row.original

    return (
      <ActionsContainer key={data.row.id}>

        <Button
          type='button'
          typeSize='medium'
          buttonType={ButtonType.OutlinedSecondary}
          onClick={() => navigate(`${service.id}/`)}
          disabled={(loadingButton !== null)}
        >
          Details
        </Button>
      </ActionsContainer>
    )
  }

  const columns = [
    {
      accessor: 'name_human_readable',
      Header: 'Service',
      Cell: (data: any) => (
        <FirstCell
          icon={'fillGearFill'}
          value={handleTooltipOfText(data.value)}
          color={getColor('service')}
        />
      )
    },
    { accessor: 'version', Header: 'Version' },
    { accessor: 'actions', Header: '', Cell: (data: any) => tableActions(data) },
  ]

  useEffect(() => {
    if (actions.error) {
      notifyWarning(actions.error?.message)
    } else if (actions?.success) {
      loadingButton && navigate(`${loadingButton.id}/actions/`)
    }
    setLoadingButton(null)
    resetServiceActions()
  }, [
    actions.error,
    actions.success
  ])

  useEffect(() => {
    if (services.data) {
      setTableData(services.data)
      setLoadData(false)
    }
  }, [services.data])

  useEffect(() => {
    fetchServicesByProjectId()
    setLoadData(true)

    return () => {
      resetServicesData()
    }
  }, [])

  return (
    <ListTable
      columns={columns}
      data={tableData}
      color={getColor('service')}
      hoverColor={getColor('lightService')}
      loading={loadData}
      skeletonImage={emptyServices}
      buttons
    />
  )
}

export default Services
