import React, { useEffect, useMemo, useState } from 'react'
import type { Column } from 'react-table'

import { Button, Tooltip } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useParams } from '@reach/router'
import styled from 'styled-components'

import TableWrapper from 'src/common/TableWrapper'
import CopyToClipboard from 'src/components/CopyToClipboard'
import Link from 'src/components/Link'
import type { MovingDataParams } from 'src/components/Table/TableRowDragDrop'
import TableRowDragDrop from 'src/components/Table/TableRowDragDrop'
import { EMPTY_CONTENT } from 'src/constants/content'
import loadingTableCells from 'src/constants/loadingTableCells'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import { getResourceTypeFromUrl } from 'src/helpers/resourceType'
import { getColor } from 'src/helpers/theme'
import { getPipelineIdFromParams } from 'src/hooks/breadcrumb'
import { useNotifications } from 'src/hooks/notification'
import { ResourceName } from 'src/pages/Resources/Summary/utils'
import usePipeline from 'src/services/hooks/pipeline'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import { int } from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { formatDateTime } from 'src/utils/timeFormatters'

const ACTION_ICON_SIZE = 18
const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

/**
 * Uses id=0 to represent a step before all steps,
 * as all step ids are positive numbers
 *
 * This allows to add a step as the first on pipeline
 */
const TRIGGER_ORDER_FIRST_STEP = 0

type PipelineStepsParams = Pick<RouteParams, 'pipelineId'>

const StyledDiv = styled.div`
  table {
    th:last-child {
      padding-right: 0;
      display: flex;
      justify-content: center;
    }

    tr td:last-child {
      padding-right: 0;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
`

interface StepData {
  id: number
  name: string
  command: string
  updated_at: string
  is_auto_generated: number
  actions?: any
  trigger_order: number
}

function PipelineSteps() {
  const params = useParams<PipelineStepsParams>()
  const pipelineId = getPipelineIdFromParams({ params })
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
  const {
    isLoading: isLoadingPipeline,
    data: pipeline,
    mutate,
  } = usePipeline(int(pipelineId), {
    revalidateIfStale: !isDragging,
  })
  const { update: updateStep } = usePipelineStep()
  const { data: staticResourceType, isLoading: isLoadingStaticResourceType } =
    useStaticResourceType(getResourceTypeFromUrl(location.pathname))
  const isCustomStepsAllowed = useMemo(() => {
    if (!pipeline || !staticResourceType) return false

    const pipelineSettings = staticResourceType.supported_operations.find(
      ({ operation }) => pipeline.operation === operation
    )?.pipeline_settings

    const isOperationUserManaged = !!(
      // TODO: Remove this once the pipeline_settings is updated in SDK-JS
      // @ts-expect-error: allow_custom_steps was replaced by is_user_managed
      pipelineSettings?.is_user_managed ??
      pipelineSettings?.allow_custom_steps
    )

    return isOperationUserManaged
  }, [
    staticResourceType,
    pipeline,
  ])
  const isLoading = isLoadingPipeline || isLoadingStaticResourceType

  const columns: Column<StepData>[] = useMemo(
    () => [
      {
        accessor: 'name',
        Header: 'name',
        Cell: (data) =>
          ResourceName({
            name: getResourceName(data.row.original as any),
            resourceType: 'steps',
            detailsPageUrl: joinPaths([
              location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id#steps',
              'steps',
              String(data.row.original.id) as ':pipelineStepId',
            ]),
            hideDefaultResourceIcon: true,
          }),
      },
      {
        accessor: 'command',
        Header: 'command',
        Cell: (data) => {
          if (!data.row.original.command) {
            return <>{EMPTY_CONTENT}</>
          }
          return (
            <CopyToClipboard id={`command${data.row.index}`}>
              <Tooltip
                title={data.row.original.command}
                enableOnlyWithEllipsisPoints
              >
                {data.row.original.command}
              </Tooltip>
            </CopyToClipboard>
          )
        },
      },
      {
        accessor: 'updated_at',
        Header: 'updated at',
        Cell: (data) => {
          if (!data.row.original.updated_at) {
            return <>{EMPTY_CONTENT}</>
          }

          return formatDateTime(data.row.original.updated_at)
        },
      },
      {
        accessor: 'actions',
        Header: () => (
          <ConditionalWrapper
            condition={isCustomStepsAllowed}
            wrapper={(children) => (
              <Link
                to={joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id#steps',
                  'steps',
                  'add',
                ])}
                hideUnderline
                hideUnderlineOnHover
                style={{
                  marginRight: 0,
                }}
              >
                {children}
              </Link>
            )}
          >
            <Button
              icon="plus"
              disabled={!isCustomStepsAllowed}
            >
              add {label.step}
            </Button>
          </ConditionalWrapper>
        ),
        Cell: (data) => {
          if (data.row.original.is_auto_generated || isDragging) {
            return <></>
          }

          return (
            <Link
              to={joinPaths([
                location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id#steps',
                'steps',
                String(data.row.original.id) as ':pipelineStepId',
                'remove',
              ])}
              hideUnderline
              hideUnderlineOnHover
              style={{
                marginRight: 0,
              }}
            >
              <Button
                key={data.row.original.id}
                noMargin
                noPadding
                typeSize="medium"
                icon="delete"
                buttonType="borderless"
                color={getColor('red.500')}
                iconSize={ACTION_ICON_SIZE}
              >
                remove
              </Button>
            </Link>
          )
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      isDragging,
      isCustomStepsAllowed,
    ]
  )

  const orderData = (
    { fromIndex, toIndex }: MovingDataParams,
    sortedData: StepData[]
  ) => {
    const itemToUpdate = pipeline?.steps.at(fromIndex)
    const isNewFirstStep = toIndex === 0
    const previousStepTriggerOrder = isNewFirstStep
      ? TRIGGER_ORDER_FIRST_STEP
      : sortedData.at(toIndex - 1)?.trigger_order

    setPendingUpdate((pendingUpdate) => pendingUpdate + 1)
    updateStep(
      {
        ...itemToUpdate,
        name: itemToUpdate?.name ?? undefined,
        description: itemToUpdate?.description ?? undefined,
        pipelineId: int(pipelineId),
        trigger_after: previousStepTriggerOrder,
      },
      () => {
        setStepsData(
          sortedData.map((step) => {
            const isUpdatedItem = step.id === itemToUpdate?.id
            if (!isUpdatedItem) return step

            return {
              ...step,
              trigger_order:
                previousStepTriggerOrder ?? TRIGGER_ORDER_FIRST_STEP,
            }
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
    <StyledDiv>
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
          hoverColor={getColor('purple.50')}
        />
      </TableWrapper>
    </StyledDiv>
  )
}

export { PipelineSteps }
