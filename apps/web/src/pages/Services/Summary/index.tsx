import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'

import emptyServices from 'assets/images/services_module.svg'

import { useServices } from '../../../redux/services'

import ListTable from '../../../app/components/core/ListTable'
import FirstCell from '../../../app/components/core/ListTable/FirstCell'
import Tooltip from '../../../app/components/core/Tooltip'
import Button, { ButtonType } from '../../../components/Button'

import { useNotifications } from '../../../app/hooks/notification'
import { getColor } from '../../../app/helpers/theme'
import iconLoader from '../../../app/helpers/iconLoader'

import Dropdown, { Variation } from '../../../components/Dropdown'

import {
  StatusContent,
  IconContent,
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

  const handleTooltipOfText = (value: any, tooltipValue?: string, onlyWithEllipsisPoints = true) => (
    <Tooltip
      styles={{}}
      disabled={false}
      simpleText={false}
      title={tooltipValue || value}
      onlyWithEllipsisPoints={onlyWithEllipsisPoints}
    >{value}</Tooltip>
  )

  const handlegetStatusColor = (statusName: SdkModels.ActionStatus) => {
    const statusList = [
      { icon: 'snooze', status: 'pending', label: 'Waiting', color: 'gray50' },
      { icon: 'timeroff', status: 'in-progress', label: 'In progress', color: 'progress50' },
      { icon: 'error', status: 'failed', label: 'Failed', color: 'failed50' },
      { icon: 'success', status: 'completed', label: 'Success', color: 'success' },
    ]

    const statusObject = statusList.find(({ status }) => (status === statusName))

    return statusObject
  }

  const handleStatusContent = (service: SdkModels.Service) => {
    if (service.last_action?.status) {
      const serviceStatus = service.last_action?.status
      const statusColor = handlegetStatusColor(serviceStatus)
      const icon = iconLoader(statusColor?.icon, 13)

      return (
        <StatusContent key={service.id}>
          <IconContent color={statusColor?.color}>{icon}</IconContent>
          <span>{statusColor?.label}</span>
        </StatusContent>
      )
    }

    return (<></>)
  }

  const handleUpdateStatusService = (serviceId: number) => {
    updateStatusServiceById(serviceId)
    setLoadingButton({
      id: serviceId,
      type: 'updateStatus'
    })
  }

  const handleReloadService = (serviceId: number) => {
    reloadServiceById(serviceId)
    setLoadingButton({
      id: serviceId,
      type: 'reload'
    })
  }

  const handleRestartService = (serviceId: number) => {
    restartServiceById(serviceId)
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
    {
      accessor: 'status',
      Header: 'Action status',
      Cell: (data: any) => {
        const service = data.row.original
        const tooltipValue = `Checked at: ${moment(service.updated_at).format('DD MMM YYYY, HH:mm a')}`
        const customizedStatusValue = handleStatusContent(service)
        return handleTooltipOfText(customizedStatusValue, tooltipValue, false)
      }
    },
    { accessor: 'actions', Header: '', Cell: (data: any) => tableActions(data) },
  ]

  useEffect(() => {
    if (actions?.error) {
      notifyWarning(actions.error?.message)
    } else if (actions?.success) {
      fetchServicesByProjectId()
      setLoadData(true)
    }
    setLoadingButton(null)
    resetServiceActions()
  }, [
    actions?.error,
    actions?.success
  ])

  useEffect(() => {
    setTableData(services.data)
    setLoadData(false)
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
