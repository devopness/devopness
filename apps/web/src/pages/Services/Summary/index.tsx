import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { Column, Cell } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import { getImageAssetURLFor } from '../../../helpers/assets'

import { useServices } from '../../../redux/services'

import Table from '../../../components/Table'
import CellWrapper from '../../../components/Table/CellWrapper'
import Tooltip from '../../../components/Tooltip'
import Button, { ButtonType } from '../../../components/Button'

import { useNotifications } from '../../../hooks/notification'
import { getColor } from '../../../helpers/theme'

import { ActionsContainer } from './styled'

const EMPTY_SERVICES = getImageAssetURLFor('services_module.svg')
interface LoadingButton {
  type: string;
  id: number;
}

interface ServiceData extends SdkModels.Service {
  actions?: any;
}

const Services = () => {
  const [loadData, setLoadData] = useState<boolean>(true)
  const [tableData, setTableData] = useState<ServiceData[]>([])
  const [loadingButton, setLoadingButton] = useState<LoadingButton | null>(null)

  const { notifyWarning } = useNotifications()

  const {
    services,
    actions,
    fetchServicesByProjectId,
    resetServicesData,
    resetServiceActions,
  } = useServices()

  const columns: Column<ServiceData>[] = [
    {
      accessor: 'type_human_readable',
      Header: 'Service',
      Cell: (data: Cell<ServiceData>) => (
        <CellWrapper
          icon={'fillGearFill'}
          value={
            <Tooltip title={data.row.original.name} enableOnlyWithEllipsisPoints>
              {data.row.original.name}
            </Tooltip>
          }
          iconBackgroundColor={getColor('service')}
        />
      )
    },
    {
      accessor: 'version',
      Header: 'Version',
      Cell: (data: Cell<ServiceData>) => (data.row.original.version || '—')
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<ServiceData>) => (
        <ActionsContainer key={data.row.id}>
          <Button
            type='button'
            typeSize='medium'
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => navigate(`${data.row.original.id}/`)}
            disabled={(loadingButton !== null)}
          >
            Details
          </Button>
        </ActionsContainer>
      )
    },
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
    <Table<ServiceData>
      columns={columns}
      data={tableData}
      hoverColor={getColor('lightService')}
      loading={loadData}
      skeletonImage={EMPTY_SERVICES}
      buttonLoadingEffect
    />
  )
}

export default Services
