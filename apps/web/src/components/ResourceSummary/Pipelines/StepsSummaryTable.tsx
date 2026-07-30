import { useEffect, useMemo, useState } from 'react'
import { Button, CopyToClipboard, Tooltip } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useMediaQuery } from '@mui/material'
import type { Column } from 'react-table'
import TableWrapper from 'src/common/TableWrapper'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceName } from 'src/components/ResourcesSummary/utils'
import type { MovingDataParams } from 'src/components/Table/TableRowDragDrop'
import TableRowDragDrop from 'src/components/Table/TableRowDragDrop'
import { EMPTY_CONTENT } from 'src/constants/content'
import loadingTableCells from 'src/constants/loadingTableCells'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import {
  getResourceIdFromUrl,
  getResourceTypePluralFromUrl,
} from 'src/helpers/resourceType'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import usePipeline from 'src/services/hooks/pipeline'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import { int } from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { formatDateTime } from 'src/utils/timeFormatters'
import styled from 'styled-components'

const ACTION_ICON_SIZE = 18
const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')

/**
 * Uses id=0 to represent a step before all steps,
 * as all step ids are positive numbers
 *
 * This allows to add a step as the first on pipeline
 */
const TRIGGER_ORDER_FIRST_STEP = 0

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
  const isMobile = useMediaQuery('(max-width:600px)')
  const pipelineId = getResourceIdFromUrl('pipelines', location.pathname)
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
  const resourceTypePlural = getResourceTypePluralFromUrl(location.pathname)
  const { data: staticResourceType, isLoading: isLoadingStaticResourceType } =
    useStaticResourceType(resourceTypePlural)
  const isCustomStepsAllowed = useMemo(() => {
    if (!pipeline || !staticResourceType) return false

    const pipelineSettings = staticResourceType.supported_operations.find(
      ({ operation }) => pipeline.operation === operation
    )?.pipeline_settings

    const isOperationUserManaged = !!pipelineSettings?.is_user_managed

    return isOperationUserManaged
  }, [
    staticResourceType,
    pipeline,
  ])
  const isLoading = isLoadingPipeline || isLoadingStaticResourceType
  const pipelineDetailsPath =
    location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id'
  const editReturnSearch = new URLSearchParams({
    'return-to-pipeline-steps': '1',
  }).toString()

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
            <CopyToClipboard
              id={`command${data.row.index}`}
              alwaysVisible={isMobile}
            >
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
              <NavigationLink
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
              </NavigationLink>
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

          const stepDetailsPath = joinPaths([
            pipelineDetailsPath,
            'steps',
            String(data.row.original.id) as ':pipelineStepId',
          ])

          return (
            <>
              <NavigationLink
                to={`${joinPaths([
                  stepDetailsPath,
                  'edit',
                ])}?${editReturnSearch}`}
                hideUnderline
                hideUnderlineOnHover
                style={{
                  marginRight: 0,
                }}
              >
                <Button
                  key={`${data.row.original.id}-edit`}
                  noPadding
                  typeSize="medium"
                  icon="edit"
                  buttonType="borderless"
                  color={getColor('blue.800')}
                  iconColor={getColor('blue.800')}
                  iconSize={ACTION_ICON_SIZE}
                  style={{ padding: '0 8px' }}
                >
                  edit
                </Button>
              </NavigationLink>
              <NavigationLink
                to={joinPaths([
                  stepDetailsPath,
                  'remove',
                ])}
                hideUnderline
                hideUnderlineOnHover
                style={{
                  marginRight: 0,
                }}
              >
                <Button
                  key={`${data.row.original.id}-remove`}
                  noPadding
                  typeSize="medium"
                  icon="delete"
                  buttonType="borderless"
                  color={getColor('red.500')}
                  iconSize={ACTION_ICON_SIZE}
                  style={{ padding: '0 8px' }}
                >
                  remove
                </Button>
              </NavigationLink>
            </>
          )
        },
      },
    ],

    [
      isDragging,
      isCustomStepsAllowed,
      pipelineDetailsPath,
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
