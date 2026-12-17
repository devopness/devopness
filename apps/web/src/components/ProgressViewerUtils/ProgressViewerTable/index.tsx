import { useEffect, useMemo, useState, type MouseEvent } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import {
  Button,
  Status,
  TimerCounter,
  Table,
  TableCellWrapper,
  type TableColumn,
} from '@devopness/ui-react'
import NavigationLink from 'src/components/NavigationLink'
import { EMPTY_CONTENT } from 'src/constants/content'
import loadingTableCells from 'src/constants/loadingTableCells'
import { getImageAssetURLFor } from 'src/helpers/assets'
import currentRoute from 'src/helpers/currentRoute'
import { getColor } from 'src/helpers/theme'
import type { useAction } from 'src/services/hooks/action'
import { preloadActionLog } from 'src/services/hooks/log'
import { isActionStatusFinished } from 'src/utils/isActionStatusFinished'
import { shouldExpandLogsByDefault } from 'src/utils/shouldExpandActionLogsByDefault'
import { formatDateTime, formatDurationTime } from 'src/utils/timeFormatters'

import { ActionLogViewer } from './ActionLogViewer'
import ProgressViewerDrawer from './ProgressViewerDrawer'
import { DrawerContainer, FlexContainer } from './styled'

const EMPTY_ACTIONS = getImageAssetURLFor('services_module.svg')
interface ProgressViewerTableProps {
  action: ReturnType<typeof useAction>['data']
}

interface EventRow {
  id: string
  target: SdkModels.ActionTarget
  step?: SdkModels.ActionStep
  expanded: boolean
  disabled: boolean
  fixedLine?: {
    activated: boolean
    lineBackgroundColor: string
    lineHoverColor: string
  }
}

function getEventRows(action: ProgressViewerTableProps['action']): EventRow[] {
  const targets = action?.targets ?? []
  const { Failed, InProgress, Pending, Queued, Skipped } =
    SdkModels.ActionStatus

  return targets.flatMap((target) => {
    const steps = target.steps ?? []
    const isSingleStep = (target.total_steps ?? steps.length) === 1
    const expandByDefault = shouldExpandLogsByDefault({
      isSingleTarget: targets.length === 1,
      isSingleStep,
      targetStatus: target.status,
    })

    let color: string | undefined
    switch (target.status) {
      case Failed:
        color = getColor('red.100')
        break
      case InProgress:
        color = getColor('blue.100')
        break
      default:
        color = getColor('green.100')
    }

    // Keep the target visible while its steps are being scheduled.
    return (steps.length ? steps : [undefined]).map((step) => {
      const status = step?.status ?? target.status
      return {
        id: `${action?.id}-${target.id}-${step?.order ?? 'target'}`,
        target,
        step,
        expanded:
          expandByDefault &&
          isActionStatusFinished(step?.status) &&
          (isSingleStep || status === Failed),
        disabled: [Pending, Queued, Skipped].includes(status),
        fixedLine: {
          activated: status === InProgress,
          lineBackgroundColor: getColor('blue.100'),
          lineHoverColor: color,
        },
      }
    })
  })
}

function handleEventClick({ target }: MouseEvent<HTMLElement>) {
  if (
    !(target instanceof Element) ||
    target.closest('button, a, [role="button"]')
  )
    return

  target
    .closest('tr')
    ?.querySelector<HTMLButtonElement>('button[data-log-toggle]:enabled')
    ?.click()
}

/**
 * Builds the navigation path to an action target resource based on the action's scope
 * @param action - The action containing scope information (organization/project/environment)
 * @param resourceType - The type of resource (e.g., 'credential', 'server')
 * @param resourceId - The ID of the resource
 * @returns The navigation path to the resource
 */
function buildActionTargetResourcePath(
  action: SdkModels.Action | undefined,
  resourceType: string,
  resourceId: number
): string {
  // Organization-level resources (e.g., credentials)
  if (action?.organization && !action?.project && !action?.environment) {
    return `/@${action.organization.url_slug}/${resourceType}s/${resourceId}`
  }

  // Project-level resources
  if (action?.project && !action?.environment) {
    return `/projects/${action.project.id}/${resourceType}s/${resourceId}`
  }

  // Environment-level resources (default)
  if (action?.project && action?.environment) {
    return `/projects/${action.project.id}/environments/${action.environment.id}/${resourceType}s/${resourceId}`
  }

  return '/'
}

function Timer(
  actionStep: Pick<
    SdkModels.ActionTarget,
    'id' | 'status' | 'started_at' | 'completed_at'
  >
) {
  const { Failed, Pending, Completed, InProgress, Skipped } =
    SdkModels.ActionStatus
  const resetTimer = [Pending].includes(actionStep.status)
  const stopTimer = [Failed, Skipped, Completed].includes(actionStep.status)
  const startTimer = [InProgress].includes(actionStep.status)

  return (
    <TimerCounter
      key={`timer${actionStep.id}`}
      timerStartDate={actionStep.started_at}
      timerFinalDate={actionStep.completed_at}
      shouldResetTimer={resetTimer}
      shouldStopTimer={stopTimer}
      shouldStartTimer={startTimer}
      formatDurationTime={formatDurationTime}
      formatDateTime={formatDateTime}
    />
  )
}

function ProgressViewerTable({
  action: openedAction,
}: ProgressViewerTableProps) {
  const hasRelatedActions =
    !!openedAction?.parent || (openedAction?.children.length ?? 0) > 0

  const events = useMemo(() => getEventRows(openedAction), [openedAction])
  useEffect(() => {
    if (!openedAction || !isActionStatusFinished(openedAction.status)) return

    for (const { target, step, expanded } of events) {
      if (!step || expanded || !isActionStatusFinished(step.status)) continue
      if (
        target.total_steps === 1 ||
        step.status === SdkModels.ActionStatus.Failed
      ) {
        preloadActionLog(openedAction.id, step.action_target_id, step.order)
      }
    }
  }, [openedAction, events])

  const [overrides, setOverrides] = useState<Record<string, boolean>>({})
  const expanded = Object.fromEntries(
    events.map((event) => [event.id, overrides[event.id] ?? event.expanded])
  )
  const showTarget = openedAction?.targets?.length !== 1

  const columns = useMemo<TableColumn<EventRow>[]>(
    () => [
      {
        id: 'timestamp',
        header: 'Timestamp',
        cell: ({ row }) => {
          const { step, target } = row.original
          const { started_at, created_at } = step ?? target
          const timestamp = started_at ?? created_at
          return timestamp ? (
            <time dateTime={timestamp}>{formatDateTime(timestamp)}</time>
          ) : (
            EMPTY_CONTENT
          )
        },
      },
      {
        id: 'event',
        header: 'Event',
        cell: ({ row }) => {
          const { step, target } = row.original
          if (step?.name && !showTarget && target.steps?.length !== 1) {
            return <TableCellWrapper value={step.name} />
          }

          const resource = target.resource_data
          let name: string | undefined
          if (resource) {
            if ('hostname' in resource) {
              name = resource.hostname
            } else if ('name' in resource) {
              name = resource.name
            } else {
              name = target.resource_type
            }
          } else {
            name = target.resource_type
          }

          return (
            <TableCellWrapper
              value={
                <>
                  {step?.name && `${step.name} · `}
                  <NavigationLink
                    to={buildActionTargetResourcePath(
                      openedAction,
                      target.resource_type,
                      target.resource_id
                    )}
                  >
                    {name}
                  </NavigationLink>
                </>
              }
            />
          )
        },
      },
      {
        id: 'status',
        header: 'Status',
        cell: ({ row }) => {
          const event = row.original.step ?? row.original.target
          return (
            <Status
              status={event.status}
              statusHumanReadable={event.status_human_readable ?? ''}
              statusReasonHumanReadable={
                event.status_reason_human_readable ?? ''
              }
            />
          )
        },
      },
      {
        id: 'duration',
        header: 'Duration',
        cell: ({ row }) => (
          <Timer {...(row.original.step ?? row.original.target)} />
        ),
      },
      {
        id: 'expander',
        header: '',
        cell: ({ row }) => {
          const { step } = row.original
          if (!step || !openedAction?.resource?.id) return null

          const isExpanded = row.getIsExpanded()
          return (
            <Button
              data-log-toggle
              type="button"
              typeSize="medium"
              icon={isExpanded ? 'arrowUp' : 'arrowDown'}
              revertOrientation
              aria-label={`Toggle logs for ${step.name || 'step'}`}
              aria-expanded={isExpanded}
              onClick={() =>
                setOverrides((previous) => ({
                  ...previous,
                  [row.id]: !isExpanded,
                }))
              }
              disabled={!isActionStatusFinished(step.status)}
            >
              LOG
            </Button>
          )
        },
      },
    ],
    [openedAction, showTarget]
  )

  return (
    <FlexContainer>
      <DrawerContainer onClick={handleEventClick}>
        <Table<EventRow>
          isLoading={!openedAction}
          loadingTableCells={loadingTableCells.progress_viewer_table}
          isEmpty={!events.length}
          emptyData={{
            image: EMPTY_ACTIONS,
            message: 'You have no action at this time.',
          }}
          columns={columns}
          data={events}
          getRowId={(event) => event.id}
          hoverColor={currentRoute().background}
          customSubRowInjection={({ original: { step } }) =>
            openedAction && step && isActionStatusFinished(step.status) ? (
              <ActionLogViewer
                actionId={openedAction.id}
                targetId={step.action_target_id}
                order={step.order}
              />
            ) : null
          }
          state={{ expanded }}
        />
      </DrawerContainer>
      <ProgressViewerDrawer
        active={hasRelatedActions}
        actionData={openedAction}
      />
    </FlexContainer>
  )
}

export { ProgressViewerTable, Timer }
