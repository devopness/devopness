import React, { Fragment, useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'
import { Column, Cell } from 'react-table'

import { usePipelines } from '../../../../redux/pipelines'
import { useStaticData } from '../../../../app/redux/static-data'

import Table from '../../../../components/Table'
import Tooltip from '../../../../components/Tooltip'
import DeleteDialog from '../../../../app/components/core/DeleteDialog'
import Button, { ButtonType } from '../../../../components/Button'
import CopyToClipboard from '../../../../components/CopyToClipboard'

import { getColor } from '../../../../helpers/theme'

import { ActionsContainer } from './styled'
import { getImageAssetURLFor } from '../../../../helpers/assets'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface PipelineData {
  id?: number;
  name?: string;
  trigger_event?: string;
  trigger_type?: string;
  default?: boolean;
  source_code?: string;
  created_at?: string;
  updated_at?: string;
  actions?: any;
}

const Pipelines = (): JSX.Element => {
  const [tableData, setTableData] = useState<PipelineData[]>([])
  const [deleteDialogIsOpen, setDeleteDialogIsOpen] = useState<boolean>(false)
  const [deleteItemData, setDeleteItemData] = useState<PipelineData | null>()

  const {
    pipelines,
    fetchApplicationPipelines,
    deleteScript,
    resetApplicationPipelinesData
  } = usePipelines()

  const {
    staticData,
    fetchApplicationOptions
  } = useStaticData()

  const { applications: { deployment_steps } } = staticData
  const staticSteps: PipelineData[] | null = deployment_steps?.map((
    staticStep: SdkModels.DeploymentDefaultStep,
    index: number
  ) => {
    return {
      id: index,
      name: staticStep?.human_readable,
      trigger_event: staticStep?.value,
      default: true,
      source_code: '—',
      created_at: '',
      updated_at: ''
    }
  }) || null

  const handleDeleteDialog = (pipelineData: PipelineData): void => {
    const deleteItem = {
      id: pipelineData.id,
      name: pipelineData.name,
      created_at: pipelineData.created_at,
      updated_at: pipelineData.updated_at
    }

    setDeleteDialogIsOpen(true)
    setDeleteItemData(deleteItem)
  }

  const handleDeleteStepPipeline = (): void => {
    if (deleteItemData?.id) {
      deleteScript(deleteItemData.id)
      setDeleteDialogIsOpen(false)
      setDeleteItemData(null)
    }
  }

  const handleAddTooltipCell = (value: string) => (
    <Tooltip title={value} enableOnlyWithEllipsisPoints>
      {value}
    </Tooltip>
  )

  const columns: Column<PipelineData>[] = [
    {
      accessor: 'name',
      Header: 'Steps',
      Cell: (data: Cell<PipelineData>) => (data.value || '—')
    },
    {
      accessor: 'source_code',
      Header: 'Command',
      Cell: (data: Cell<PipelineData>) => {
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
      Cell: (data: Cell<PipelineData>) => handleAddTooltipCell(moment(data.value).format('DD MMM YYYY, HH:mm a'))
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<PipelineData>) => {
        if (data.row.original?.default) {
          return <ActionsContainer key={data.row.id} />
        }

        return (
          <ActionsContainer key={data.row.original.id} >
            <Button
              type='button'
              typeSize='medium'
              color={getColor('gray50')}
              icon='delete'
              buttonType={ButtonType.OutlinedAuxiliary}
              onClick={() => handleDeleteDialog(data.row.original)}
            >
              REMOVE
            </Button>
          </ActionsContainer>
        )
      }
    },
  ]

  useEffect(() => {
    if (pipelines.data && staticData) {
      const pipelinesData: PipelineData[] = pipelines.data
      const steps = staticSteps?.map((staticStep: PipelineData) => {
        const group = pipelinesData
          .filter(({ trigger_event }) => {
            return (trigger_event === staticStep?.trigger_event)
          })

        const filterByType = (type: string) => group
          .filter(({ trigger_type }) => (trigger_type === type))

        return [
          ...filterByType('before'),
          staticStep,
          ...filterByType('after')
        ]
      }).reduce((acc, curr) => ([...acc, ...curr]))

      steps && setTableData(steps)
    }
  }, [pipelines.data, staticData])

  useEffect(() => {
    fetchApplicationPipelines()
    fetchApplicationOptions()
    return () => {
      resetApplicationPipelinesData()
    }
  }, [])

  return (
    <Fragment>
      <DeleteDialog
        label='You are about to delete this step pipeline'
        handleClose={() => setDeleteDialogIsOpen(false)}
        isOpen={deleteDialogIsOpen}
        onDelete={handleDeleteStepPipeline}
        item={deleteItemData || []}
      />
      <Table<PipelineData>
        columns={columns}
        data={tableData}
        hoverColor={getColor('lightApplications')}
        loading={pipelines.loading}
        skeletonImage={EMPTY_APPLICATIONS}
        buttonLoadingEffect
      />
    </Fragment>
  )
}

export default Pipelines
