import React, { Fragment, useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import moment from 'moment'
import { Column, Cell } from 'react-table'

import { usePipelines } from 'src/redux/pipelines'
import { useStaticData } from 'src/app/redux/static-data'

import Table from 'src/components/Table'
import Tooltip from 'src/components/Tooltip'
import DeleteDialog from 'src/app/components/core/DeleteDialog'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'

import TableWrapper from 'src/common/TableWrapper'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import { getColor } from 'src/helpers/theme'

import { ActionsContainer } from './styled'
import { getImageAssetURLFor } from 'src/helpers/assets'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface PipelineData {
  id: number
  name: string
  trigger_event: string
  trigger_type?: string
  source_code: string
  default?: boolean
  created_at?: string
  updated_at?: string
  actions?: any
}

interface PipelineDeleteData {
  id: number
  name: string
  created_at?: string
  updated_at?: string
}

const PipelinesSummary = () => {
  const [tableData, setTableData] = useState<PipelineData[]>([])
  const [deleteDialogIsOpen, setDeleteDialogIsOpen] = useState<boolean>(false)
  const [
    deleteItemData,
    setDeleteItemData,
  ] = useState<PipelineDeleteData | null>(null)
  const [staticSteps, setStaticSteps] = useState<PipelineData[]>([])

  const { pipelines, deletePipeline } = usePipelines()
  const { staticData, fetchApplicationOptions } = useStaticData()

  const handleDeleteDialog = (pipelineData: PipelineData): void => {
    const deleteItem = {
      id: pipelineData.id,
      name: pipelineData.name,
      created_at: pipelineData.created_at,
      updated_at: pipelineData.updated_at,
    }

    setDeleteDialogIsOpen(true)
    setDeleteItemData(deleteItem)
  }

  const handleDeleteStepPipeline = (): void => {
    if (deleteItemData && deleteItemData.id) {
      deletePipeline(deleteItemData.id)
      setDeleteDialogIsOpen(false)
      setDeleteItemData(null)
    }
  }

  const handleAddTooltipCell = (value: string) => (
    <Tooltip title={value} enableOnlyWithEllipsisPoints>
      {value}
    </Tooltip>
  )

  useEffect(() => {
    if (Array.isArray(pipelines.data) && staticSteps.length > 0) {
      const pipelinesData: PipelineData[] = pipelines.data

      const steps = staticSteps
        .map((staticStep: PipelineData) => {
          const group = pipelinesData.filter(({ trigger_event }) => {
            return trigger_event === staticStep.trigger_event
          })

          const filterByType = (type: string) => {
            return group.filter(({ trigger_type }) => trigger_type === type)
          }

          return [
            ...filterByType('before'),
            staticStep,
            ...filterByType('after'),
          ]
        })
        .reduce((acc, curr) => [...acc, ...curr])

      setTableData(steps)
    }
  }, [pipelines.data, staticSteps])

  useEffect(() => {
    if (staticData.applications.deployment_steps) {
      const staticSteps = staticData.applications.deployment_steps.map(
        (staticStep: SdkModels.DeploymentDefaultStep, index: number) => ({
          id: index,
          name: staticStep.human_readable,
          trigger_event: staticStep.value,
          default: true,
          source_code: '—',
          created_at: '',
          updated_at: '',
        })
      )

      setStaticSteps(staticSteps)
    }
  }, [staticData.applications.deployment_steps])

  useEffect(() => {
    fetchApplicationOptions()
  }, [])

  const columns: Column<PipelineData>[] = [
    {
      accessor: 'name',
      Header: 'Steps',
      Cell: (data: Cell<PipelineData>) => data.row.original.name || '—',
    },
    {
      accessor: 'source_code',
      Header: 'Command',
      Cell: (data: Cell<PipelineData>) => {
        if (data.row.original.default) {
          return handleAddTooltipCell(data.value)
        } else if (data.row.original.source_code) {
          return (
            <CopyToClipboard index={`command${data.row.index}`}>
              {handleAddTooltipCell(data.row.original.source_code)}
            </CopyToClipboard>
          )
        }
        return '—'
      },
    },
    {
      accessor: 'updated_at',
      Header: 'Updated At',
      Cell: (data: Cell<PipelineData>) => {
        const { updated_at } = data.row.original
        if (!updated_at) {
          return '—'
        }
        const formatedValue = moment(updated_at).format('DD MMM YYYY, HH:mm a')
        return handleAddTooltipCell(formatedValue)
      },
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: (data: Cell<PipelineData>) => {
        if (data.row.original.default) {
          return <ActionsContainer key={data.row.id} />
        }

        return (
          <ActionsContainer key={data.row.original.id}>
            <Button
              type="button"
              typeSize="medium"
              color={getColor('gray50')}
              icon="delete"
              buttonType={ButtonType.OutlinedAuxiliary}
              onClick={() => handleDeleteDialog(data.row.original)}
            >
              REMOVE
            </Button>
          </ActionsContainer>
        )
      },
    },
  ]

  return (
    <Fragment>
      <DeleteDialog
        label="You are about to delete this step pipeline"
        handleClose={() => setDeleteDialogIsOpen(false)}
        isOpen={deleteDialogIsOpen}
        onDelete={handleDeleteStepPipeline}
        item={deleteItemData}
      />
      <TableWrapper
        isLoading={pipelines.loading}
        loadingTableCells={loadingTableCells.application_pipelines}
        isEmpty={!tableData?.length}
        emptyData={{
          image: EMPTY_APPLICATIONS,
        }}
      >
        <Table<PipelineData>
          columns={columns}
          data={tableData}
          hoverColor={getColor('lightApplications')}
        />
      </TableWrapper>
    </Fragment>
  )
}

export default PipelinesSummary
