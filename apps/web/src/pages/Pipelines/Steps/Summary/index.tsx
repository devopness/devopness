import React, { Fragment, useEffect, useState } from 'react'
import { Column } from 'react-table'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import CopyToClipboard from 'src/components/CopyToClipboard'
import TableRowDragDrop, {
  MovingDataParams,
} from 'src/components/Table/TableRowDragDrop'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import usePipeline from 'src/services/hooks/pipeline'
import { int } from 'src/utils/int'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

interface PipelineStepsProps {
  pipelineId: string
}

interface StepData {
  id: number
  name: string
  command: string
  is_auto_generated: number
  actions?: any
  trigger_order: number
}

const PipelineSteps = ({ pipelineId }: PipelineStepsProps) => {
  const { notifyError } = useNotifications()

  const [isDragging, setIsDragging] = useState(false)
  const [stepsData, setStepsData] = useState<StepData[]>([])
  const [pendingUpdate, setPendingUpdate] = useState<number>(0)
  const { isLoading, pipeline, mutate, updateStep } = usePipeline(
    Number(pipelineId),
    {
      revalidateIfStale: !isDragging,
    }
  )
  const handleAddTooltipCell = (value: string) => (
    <Tooltip title={value} enableOnlyWithEllipsisPoints>
      {value}
    </Tooltip>
  )

  const columns: Column<StepData>[] = [
    {
      accessor: 'name',
      Header: 'Steps',
      Cell: (data) => <Fragment>{data.row.original.name || '—'}</Fragment>,
    },
    {
      accessor: 'command',
      Header: 'Command',
      Cell: (data) => {
        if (data.row.original.command) {
          return handleAddTooltipCell(data.value)
        } else if (data.row.original.command) {
          return (
            <CopyToClipboard index={`command${data.row.index}`}>
              {handleAddTooltipCell(data.row.original.command)}
            </CopyToClipboard>
          )
        }
        return <Fragment>-</Fragment>
      },
    },
    {
      accessor: 'is_auto_generated',
      Header: '',
      Cell: (data) => {
        const { is_auto_generated } = data.row.original
        if (!is_auto_generated) {
          return <Fragment />
        }
        return <Fragment>Auto generated Step</Fragment>
      },
    },
  ]

  const orderData = (
    { fromIndex, toIndex }: MovingDataParams,
    sortedData: StepData[]
  ) => {
    const itemToUpdate = pipeline?.data?.steps[fromIndex] || {}
    const addAfter = sortedData[toIndex - 1]?.trigger_order || 0
    const { id, name, command, runner } = itemToUpdate

    if (!itemToUpdate) return
    setPendingUpdate((pendingUpdate) => pendingUpdate + 1)
    if (pipelineId)
      updateStep(
        {
          id,
          pipelineId: int(pipelineId) as number,
          name,
          command,
          runner,
          trigger_after: addAfter,
        },
        () => {
          setStepsData(
            sortedData.map((step) => {
              const isUpdatedItem = step.id === id
              return isUpdatedItem ? { ...step, trigger_order: addAfter } : step
            })
          )
          setPendingUpdate((pendingUpdate) => pendingUpdate - 1)
          if (!pendingUpdate) mutate()
        },
        (error) => {
          setPendingUpdate(0)
          mutate()
          notifyError(error.message)
        }
      )
  }

  useEffect(() => {
    !isDragging &&
      pipeline?.data?.steps &&
      setStepsData(
        pipeline?.data?.steps?.map((data: any) => ({
          ...data,
          blockDrag: !!data.is_default_step && {
            message: 'The order of default steps cannot be changed',
          },
        }))
      )
  }, [pipeline?.data?.steps])

  return (
    <TableWrapper
      isLoading={isLoading}
      loadingTableCells={loadingTableCells.application_pipelines}
      isEmpty={!pipeline?.data?.steps?.length}
      emptyData={{
        image: EMPTY_APPLICATIONS,
      }}
    >
      <TableRowDragDrop<StepData>
        columns={columns}
        data={stepsData}
        onDrop={orderData}
        onDrag={setIsDragging}
        hoverColor={getColor('lightApplications')}
      />
    </TableWrapper>
  )
}

export default PipelineSteps
