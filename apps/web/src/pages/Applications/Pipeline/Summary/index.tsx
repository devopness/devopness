import React, { useEffect, useState } from 'react'
import moment from 'moment'

import { usePipelines } from '../../../../app/redux/pipelines'

import ListTable from '../../../../app/components/core/ListTable'
import Tooltip from '../../../../app/components/core/Tooltip'
import DeleteDialog from '../../../../app/components/core/DeleteDialog'
import Button, { ButtonType } from '../../../../components/Button'
import CopyToClipboard from '../../../../components/CopyToClipboard'

import { getColor } from '../../../../app/helpers/theme'

import empty_applications from 'assets/images/applications_module.svg'

import { ActionsContainer } from './styled'

interface Pipeline {
  id?: number;
  name?: string;
  trigger_event?: string;
  trigger_type?: string;
  default?: boolean;
  source_code?: string;
  created_at?: string;
  updated_at?: string;
}

const Pipelines: React.FC = (): JSX.Element => {
  const [loadData, setLoadData] = useState<boolean>(true)
  const [tableData, setTableData] = useState<Pipeline[]>([])
  const [deleteDialogIsOpen, setDeleteDialogIsOpen] = useState<boolean>(false)
  const [deleteItemData, setDeleteItemData] = useState<Pipeline | null>()

  const staticSteps: Pipeline[] = [
    {
      id: 1,
      name: 'Get new release',
      trigger_event: 'get-new-release',
      default: true,
      source_code: '—',
      created_at: '',
      updated_at: ''
    },
    {
      id: 2,
      name: 'Install dependencies',
      trigger_event: 'install-dependencies',
      default: true,
      source_code: '—',
      created_at: '',
      updated_at: ''
    },
    {
      id: 3,
      name: 'Activate new release',
      trigger_event: 'activate-new-release',
      default: true,
      source_code: '—',
      created_at: '',
      updated_at: ''
    },
    {
      id: 4,
      name: 'Remove old releases',
      trigger_event: 'remove-old-releases',
      default: true,
      source_code: '—',
      created_at: '',
      updated_at: ''
    },
  ]

  const {
    pipelines,
    fetchApplicationPipelines,
    deleteScript,
  } = usePipelines()

  const handleDeleteDialog = (pipelineData: Pipeline): void => {
    const deleteItem = {
      id: pipelineData.id,
      name: pipelineData.name,
      created_at: pipelineData.created_at,
      updated_at: pipelineData.updated_at
    }

    setDeleteDialogIsOpen(true)
    setDeleteItemData(deleteItem);
  }

  const handleDeleteStepPipeline = (): void => {
    deleteScript(deleteItemData?.id);
    setDeleteDialogIsOpen(false)
    setDeleteItemData(null)
  }

  const actions = (data: any) => {
    const { row } = data

    if (row.original?.default) {
      return <ActionsContainer key={row.id} ></ActionsContainer>
    }

    return (
      <ActionsContainer key={row.original.id} >
        <Button
          type='button'
          typeSize={'medium'}
          color={getColor('gray50')}
          icon='delete'
          buttonType={ButtonType.OutlinedAuxiliary}
          onClick={() => handleDeleteDialog(row?.original)}
        >
          REMOVE
        </Button>
      </ActionsContainer>
    )
  }

  const handleAddTooltipCell = (value: string) => (<>
    <Tooltip
      styles={null}
      disabled={false}
      simpleText={false}
      title={value}
      onlyWithEllipsisPoints
    >{value}</Tooltip>
  </>)

  const columns = [
    { accessor: 'name', Header: 'Steps' },
    {
      accessor: 'source_code',
      Header: 'Command',
      Cell: (data: any) => {
        if (data.row.original?.default) {
          return handleAddTooltipCell(data.value)
        }
        return (<CopyToClipboard index={`command${data.row.index}`}>
          {handleAddTooltipCell(data.value)}
        </CopyToClipboard>)
      }
    },
    {
      accessor: 'updated_at',
      Header: 'Updated At',
      Cell: (data: any) => handleAddTooltipCell(moment(data.value).format('DD MMM YYYY, HH:mm a'))
    },
    { accessor: 'actions', Header: '', Cell: (data: any) => actions(data) },
  ]

  useEffect(() => {
    if (pipelines.data) {
      const pipelinesData: Pipeline[] = pipelines.data
      const steps = staticSteps
        .map((staticStep) => {
          const group = pipelinesData
            .filter(({ trigger_event }) => {
              return (trigger_event === staticStep.trigger_event)
            })

          const filterByType = (type: string) => group
            .filter(({ trigger_type }) => (trigger_type === type))

          return [
            ...filterByType('before'),
            staticStep,
            ...filterByType('after')
          ]
        })
        .reduce((acc, curr) => ([...acc, ...curr]))

      setTableData(steps)
    }

    setLoadData(false)
  }, [pipelines.data])

  useEffect(() => {
    fetchApplicationPipelines()
    setLoadData(true)
  }, [])

  return (
    <>
      <DeleteDialog
        label='You are about to delete this step pipeline'
        handleClose={() => setDeleteDialogIsOpen(false)}
        isOpen={deleteDialogIsOpen}
        onDelete={handleDeleteStepPipeline}
        item={deleteItemData || []}
      />
      <ListTable
        columns={columns}
        data={tableData || []}
        color={getColor('applications')}
        hoverColor={getColor('lightApplications')}
        loading={loadData}
        skeletonImage={empty_applications}
        buttons
      />
    </>
  )
}

export default Pipelines
