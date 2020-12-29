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

import Dropdown, { Variation } from '../../../components/Dropdown'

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
    reloadServiceById,
    restartServiceById,
    resetServiceActions,
    updateStatusServiceById
  } = useServices()

  const openedServiceEnvironmentId = (service: SdkModels.Service): SdkModels.ServiceReload | SdkModels.ServiceStatusUpdate | SdkModels.ServiceRestart => {
    if (Array.isArray(service.environments) && service.environments.length) {
      return { environment_id: service.environments[0].id }
    }
    return { environment_id: Number(undefined) }
  }

  const handleTooltipOfText = (value: any, tooltipValue?: string, onlyWithEllipsisPoints = true) => (
    <Tooltip
      styles={{}}
      disabled={false}
      simpleText={false}
      title={tooltipValue || value}
      onlyWithEllipsisPoints={onlyWithEllipsisPoints}
    >{value}</Tooltip>
  )

  const handleUpdateStatusService = (service: SdkModels.Service) => {
    const serviceEnvironmentId = openedServiceEnvironmentId(service)
    updateStatusServiceById(service.id, serviceEnvironmentId)
    setLoadingButton({
      id: service.id,
      type: 'updateStatus'
    })
  }

  const handleReloadService = (service: SdkModels.Service) => {
    const serviceEnvironmentId = openedServiceEnvironmentId(service)
    reloadServiceById(service.id, serviceEnvironmentId)
    setLoadingButton({
      id: service.id,
      type: 'reload'
    })
  }

  const handleRestartService = (service: SdkModels.Service) => {
    const serviceEnvironmentId = openedServiceEnvironmentId(service)
    restartServiceById(service.id, serviceEnvironmentId)
    setLoadingButton({
      id: service.id,
      type: 'restart'
    })
  }

  const tableActions = (data: any) => {
    const service: SdkModels.Service = data.row.original

    const options = [
      {
        label: 'Status',
        onClick: () => {
          (service?.id) && handleUpdateStatusService(service)
        }
      },
      {
        label: 'Reload',
        onClick: () => {
          (service?.id) && handleReloadService(service)
        }
      },
      {
        label: 'Restart',
        onClick: () => {
          (service?.id) && handleRestartService(service)
        }
      },
    ]

    return (
      <ActionsContainer key={data.row.id}>
        <Dropdown
          id='service-table-dropdown'
          items={options}
          variation={Variation.DefaultButton}
          buttonProps={{
            revertOrientation: true,
            buttonType: ButtonType.OutlinedAuxiliary
          }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          label='Actions'
        />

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
