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
    openedService,
    services,
    actions,
    fetchServiceById,
    fetchServicesByProjectId,
    resetServicesData,
    reloadServiceById,
    restartServiceById,
    resetServiceActions,
    updateStatusServiceById
  } = useServices()

  const openedServiceEnvironmentId = (serviceId: number): SdkModels.ServiceReload => {
    fetchServiceById(serviceId)
    const { data } = openedService
    const environment_id = data?.environments
      ? data.environments[0].id
      : Number(undefined)

    return {
      environment_id
    }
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

  const handleUpdateStatusService = (serviceId: number) => {
    const serviceEnvironmentId = openedServiceEnvironmentId(serviceId)
    updateStatusServiceById(serviceId, serviceEnvironmentId)
    setLoadingButton({
      id: serviceId,
      type: 'updateStatus'
    })
  }

  const handleReloadService = (serviceId: number) => {
    const serviceEnvironmentId = openedServiceEnvironmentId(serviceId)
    reloadServiceById(serviceId, serviceEnvironmentId)
    setLoadingButton({
      id: serviceId,
      type: 'reload'
    })
  }

  const handleRestartService = (serviceId: number) => {
    const serviceEnvironmentId = openedServiceEnvironmentId(serviceId)
    restartServiceById(serviceId, serviceEnvironmentId)
    setLoadingButton({
      id: serviceId,
      type: 'restart'
    })
  }

  const tableActions = (data: any) => {
    const service: SdkModels.Service = data.row.original

    const options = [
      {
        label: 'Status',
        onClick: () => {
          handleUpdateStatusService(service.id)
        }
      },
      {
        label: 'Reload',
        onClick: () => {
          handleReloadService(service.id)
        }
      },
      {
        label: 'Restart',
        onClick: () => {
          handleRestartService(service.id)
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
      fetchServicesByProjectId()
      setLoadData(true)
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
