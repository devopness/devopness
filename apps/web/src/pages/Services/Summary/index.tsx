import React, { useEffect, useState } from 'react'
import { Column, Cell } from 'react-table'
import { SdkModels } from '@devopness/sdk-js'

import useLocation from 'src/hooks/useLocation'
import { getImageAssetURLFor } from '../../../helpers/assets'
import { useServices } from '../../../redux/services'

import Table from '../../../components/Table'
import LoadingTable from 'src/components/Table/Loading'
import CellWrapper from '../../../components/Table/CellWrapper'
import Tooltip from '../../../components/Tooltip'
import Button, { ButtonType } from '../../../components/Button'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import { getColor } from '../../../helpers/theme'

import { ActionsContainer } from './styled'

const EMPTY_SERVICES = getImageAssetURLFor('services_module.svg')

interface ServiceData extends SdkModels.Service {
  actions?: any
}

interface ServiceProps {
  projectId: number
  environmentId: number
}

const Services = ({ projectId, environmentId }: ServiceProps) => {
  const [tableData, setTableData] = useState<ServiceData[]>([])
  const { navigate } = useLocation()

  const { services } = useServices()

  const columns: Column<ServiceData>[] = [
    {
      accessor: 'type_human_readable',
      Header: 'Service',
      Cell: (data: Cell<ServiceData>) => (
        <CellWrapper
          icon="fillGearFill"
          value={
            <Tooltip
              title={data.row.original.name}
              enableOnlyWithEllipsisPoints
            >
              {data.row.original.name}
            </Tooltip>
          }
          iconBackgroundColor={getColor('service')}
        />
      ),
    },
    {
      accessor: 'version',
      Header: 'Version',
      Cell: (data: Cell<ServiceData>) => data.row.original.version || '—',
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<ServiceData>) => (
        <ActionsContainer key={data.row.id}>
          <Button
            type="button"
            typeSize="medium"
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() => {
              navigate(
                `/projects/${projectId}/environments/${environmentId}/services/${data.row.original.id}/`
              )
            }}
          >
            Details
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  useEffect(() => {
    if (Array.isArray(services.data)) {
      setTableData(services.data)
    }
  }, [services.data])

  return (
    <>
      {services.loading && <LoadingTable cells={loadingTableCells.services} />}
      {!services.loading && services.data && (
        <Table<ServiceData>
          columns={columns}
          data={tableData}
          hoverColor={getColor('lightService')}
          skeletonImage={EMPTY_SERVICES}
        />
      )}
    </>
  )
}

export default Services
