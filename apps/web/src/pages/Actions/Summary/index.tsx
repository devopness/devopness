import React, { useMemo } from 'react'
import { Tooltip } from '@devopness/ui-react'
import { useParams } from '@reach/router'
import NavigationLink from 'src/components/NavigationLink'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import Status from 'src/components/Status'
import CellWrapper from 'src/components/Table/CellWrapper'
import { EMPTY_CONTENT } from 'src/constants/content'
import {
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { getColor } from 'src/helpers/theme'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { useActionsByResourceType } from 'src/services/hooks/actionsByResource'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Timer } from 'src/utils/ProgressViewerUtils/ProgressViewerTable/index'
import { formatDateTime } from 'src/utils/timeFormatters'

const DEFAULT_EMPTY_TABLE_IMAGE = getImageAssetURLFor('applications_module.svg')

type ActionSummaryParams = Pick<
  RouteParams,
  | 'environmentId'
  | 'resourceType'
  | 'resourceId'
  | 'subResourceType'
  | 'subResourceId'
  | 'pipelineId'
  | 'projectId'
>

/**
 * Optional props for ActionsSummary to support TanStack Router migration.
 * When provided, these props override useParams from @reach/router.
 *
 * TanStack Router passes numeric IDs (via parseParams), while legacy Reach Router passes strings.
 * We accept both to support gradual migration.
 *
 * TODO - Actions Migration:
 * Once all routes are migrated to TanStack Router:
 * 1. Make these props REQUIRED (remove the ? optional markers)
 * 2. Remove useParams from @reach/router dependency
 * 3. Remove the fallback to useParams in the component
 * 4. Update all callers to pass props explicitly
 * 5. Change number | string to just number
 */
interface ActionsSummaryProps {
  projectId?: number | string
  environmentId?: number | string
  resourceId?: number | string
  resourceType?: string
  subResourceId?: number | string
  subResourceType?: string
  pipelineId?: number | string
}

const COLUMNS_BY_RESOURCE_ID = [
  {
    name: 'action_id',
    header: 'action',
  },
  {
    name: 'type_human_readable',
    header: 'operation',
  },
  {
    name: 'status',
  },
  {
    name: 'started_at',
    header: 'start time',
  },
  {
    name: 'duration',
  },
]

const COLUMNS_BY_RESOURCE_TYPE = [
  {
    name: 'action_id',
    header: 'action',
  },
  {
    name: 'name',
    header: 'resource',
  },
  {
    name: 'operation',
  },
  {
    name: 'status',
  },
  {
    name: 'started_at',
    header: 'start time',
  },
  {
    name: 'duration',
  },
]

const formatStartDate = ({
  startedAt,
  triggeredBy,
}: {
  startedAt: string | null
  triggeredBy: string
}) => {
  const createAtTooltip = `${formatDateTime(startedAt)} (by ${triggeredBy})`

  return (
    <Tooltip
      title={createAtTooltip}
      enableOnlyWithEllipsisPoints
    >
      {createAtTooltip}
    </Tooltip>
  )
}

function ActionsSummary(props?: ActionsSummaryProps) {
  // TODO - Actions Migration:
  // Once all routes migrated, remove useParams and use only props
  // Only call useParams when props not provided (legacy Reach Router routes)
  const paramsFromRouter = props ? {} : useParams<ActionSummaryParams>()

  // Use props if provided (TanStack Router), otherwise fall back to useParams (legacy Reach Router)
  const pipelineId = props?.pipelineId ?? paramsFromRouter.pipelineId
  const subResourceType =
    props?.subResourceType ?? paramsFromRouter.subResourceType
  const subResourceId = props?.subResourceId ?? paramsFromRouter.subResourceId
  const resourceType = props?.resourceType ?? paramsFromRouter.resourceType
  const resourceId = props?.resourceId ?? paramsFromRouter.resourceId
  const environmentId = props?.environmentId ?? paramsFromRouter.environmentId
  const projectId = props?.projectId ?? paramsFromRouter.projectId
  const isTargetActionsRoute = location.pathname?.includes('targets') ?? false

  const currentResourceType = pipelineId
    ? 'pipelines'
    : subResourceType || resourceType
  const hasSubResource = !!subResourceType
  const isResourceType = !!resourceType && !hasSubResource
  const isSubResourceType = hasSubResource
  const currentResourceId = pipelineId
    ? pipelineId
    : (isSubResourceType && subResourceId) ||
      (isResourceType && resourceId) ||
      undefined

  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    data: actions,
    pageCount,
    isLoading,
  } = useBreadcrumbState(
    useActionsByResourceType({
      resourceTypePlural: currentResourceType ?? 'environments',
      resourceId: int(currentResourceId),
      environmentId: int(environmentId),
      getTargets: isTargetActionsRoute,
      page: currentPage ?? undefined,
      options: {
        onSuccess: (data) => {
          setPageCount(data.pageCount)
        },
      },
    })
  )

  const tableSchema = useMemo(() => {
    if (isTargetActionsRoute) return COLUMNS_BY_RESOURCE_TYPE

    return resourceId ? COLUMNS_BY_RESOURCE_ID : COLUMNS_BY_RESOURCE_TYPE
  }, [
    isTargetActionsRoute,
    resourceId,
  ])

  const tableData = useMemo(
    () =>
      actions?.map((data) => ({
        ...data,
        operation: `${data.resource.type_human_readable}: ${data.type_human_readable}`,
        action_id: (
          <NavigationLink
            to={joinPaths([
              '/',
              'actions',
              String(data.id) as ':actionId',
            ])}
          >
            #{data.id}
          </NavigationLink>
        ),
        status: data.status ? (
          <Status
            status={data.status}
            statusHumanReadable={data.status_human_readable}
            statusReasonHumanReadable={data.status_reason_human_readable}
          />
        ) : (
          EMPTY_CONTENT
        ),
        started_at: formatStartDate({
          startedAt: data.started_at,
          triggeredBy: data.triggered_from.name,
        }),
        name: (
          <CellWrapper
            iconTooltip={data.resource.type_human_readable}
            icon={
              resourceTypeToIcon[
                data.resource.type as keyof typeof resourceTypeToIcon
              ]
            }
            iconBackgroundColor={getColor(
              resourceTypeToColor[
                data.resource.type as keyof typeof resourceTypeToColor
              ]
            )}
            value={
              <NavigationLink
                to={joinPaths([
                  '/',
                  'projects',
                  String(projectId) as ':projectId',
                  'environments',
                  String(environmentId) as ':environmentId',
                  `${data.resource.type as Exclude<`${typeof data.resource.type}`, 'deployment'>}s` as const,
                  String(data.resource.data?.id) as ':resourceId',
                ])}
                hideUnderline
              >
                {data.resource?.data?.name}
              </NavigationLink>
            }
          />
        ),
        duration: Timer(data),
      })) ?? [],
    [
      projectId,
      environmentId,
      actions,
    ]
  )

  return (
    <ResourceSummaryTable
      data={tableData}
      isLoading={isLoading}
      pageCount={pageCount}
      pagination={pagination}
      navigateCallback={() => null}
      emptyTableImage={DEFAULT_EMPTY_TABLE_IMAGE}
      schema={tableSchema}
      tableProps={{
        alignEndLastColumn: false,
      }}
    />
  )
}

export { ActionsSummary }
