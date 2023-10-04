import React, { Fragment, useEffect, useMemo, useState } from 'react'
import type { Column } from 'react-table'

import path from 'path'

import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import CopyToClipboard from 'src/components/CopyToClipboard'
import type { MovingDataParams } from 'src/components/Table/TableRowDragDrop'
import TableRowDragDrop from 'src/components/Table/TableRowDragDrop'
import Tooltip from 'src/components/Tooltip'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import usePipeline from 'src/services/hooks/pipeline'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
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

function PipelineSteps({ pipelineId }: PipelineStepsProps) {
  const { notifyError } = useNotifications()
  const [
    isDragging,
    setIsDragging,
  ] = useState(false)
  const [
    stepsData,
    setStepsData,
  ] = useState<StepData[]>([])
  const [
    pendingUpdate,
    setPendingUpdate,
  ] = useState<number>(0)
  const { navigate, location } = useLocation()
  const {
    isLoading,
    data: pipeline,
    mutate,
    updateStep,
  } = usePipeline(Number(pipelineId), {
    revalidateIfStale: !isDragging,
  })

  const handleAddTooltipCell = (value: string) => (
    <Tooltip
      title={value}
      enableOnlyWithEllipsisPoints
    >
      {value}
    </Tooltip>
  )

  const handleRemoveButton = (stepId: number) => {
    const { pathname } = location
    navigate(path.join(pathname, String(stepId), 'remove'))
  }

  const columns: Column<StepData>[] = useMemo(
    () => [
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
            return (
              <CopyToClipboard index={`command${data.row.index}`}>
                {handleAddTooltipCell(data.row.original.command)}
              </CopyToClipboard>
            )
          } else {
            return <>-</>
          }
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

      {
        accessor: 'actions',
        Header: '',
        Cell: (data) => {
          if (data.row.original.is_auto_generated || isDragging) {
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
                onClick={() => handleRemoveButton(data.row.original.id)}
              >
                REMOVE
              </Button>
            </ActionsContainer>
          )
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      isDragging,
    ]
  )

  const orderData = (
    { fromIndex, toIndex }: MovingDataParams,
    sortedData: StepData[]
  ) => {
    const itemToUpdate = pipeline?.steps[fromIndex] || {}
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
      pipeline?.steps &&
      setStepsData(
        pipeline?.steps?.map((data: any) => ({
          ...data,
          blockDrag: !!data.is_default_step && {
            message: 'The order of default steps cannot be changed',
          },
        }))
      )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    pipeline?.steps,
  ])

  return (
    <>
      <TableWrapper
        isLoading={isLoading}
        loadingTableCells={loadingTableCells.pipeline_steps}
        isEmpty={!pipeline?.steps?.length}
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
    </>
  )
}

export default PipelineSteps
