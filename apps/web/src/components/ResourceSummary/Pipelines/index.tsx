import { useNavigate } from '@tanstack/react-router'
import { camelCase } from 'lodash'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { EmptyPage } from 'src/components/ResourcesSummary/emptyPage'
import { ResourceName } from 'src/components/ResourcesSummary/utils'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { formatTextToSingular } from 'src/helpers/format'
import usePagination from 'src/hooks/usePagination'
import { usePipelinesByResource } from 'src/services/hooks/pipelinesByResource'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName, isResourceTypePlural } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
import { formatDateTime } from 'src/utils/timeFormatters'
import type { CamelCase } from 'src/utils/type-guards'
import { isObjectKeyValidator } from 'src/utils/type-guards'

type PipelinesSummaryTableProps = Pick<
  RouteParams,
  | 'projectId'
  | 'environmentId'
  | 'resourceType'
  | 'resourceId'
  | 'subResourceType'
  | 'subResourceId'
>

function PipelinesSummaryTable({
  resourceId,
  resourceType,
  subResourceId,
  subResourceType,
}: PipelinesSummaryTableProps) {
  const pipelineResourceId = subResourceId ?? resourceId
  const pipelineResourceType = subResourceType ?? resourceType
  const basePath = window.location
    .pathname as '/projects/:projectId/environments/:environments/:resourceType/:resourceId'

  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination()
  const {
    pageCount,
    data: tableData,
    isLoading,
  } = usePipelinesByResource({
    resourceType: pipelineResourceType ?? '',
    resourceId: int(pipelineResourceId),
    page: currentPage ?? undefined,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })
  const navigateCallback: Parameters<
    typeof ResourcesSummary
  >[0]['navigateCallback'] = (action, rowData) => {
    const actionPathMapper = {
      run: joinPaths([
        basePath,
        'deploy',
      ]),
      remove: joinPaths([
        basePath,
        'pipelines',
        String(rowData.id) as ':pipelineId',
        'remove',
      ]),
      add: joinPaths([
        basePath,
        'pipelines',
        'add',
      ]),
    } as const satisfies {
      [key in typeof action]?: string
    }

    if (!isObjectKeyValidator(actionPathMapper)(action)) return

    navigate({
      to: actionPathMapper[action] as any,
      state: {
        pipeline: JSON.stringify(
          (tableData ?? []).find(({ id }) => rowData.id === id)
        ),
      } as any,
    })
  }

  if (!isLoading && !tableData?.length) {
    const resourceTypeLabel = isResourceTypePlural(pipelineResourceType)
      ? label[
          formatTextToSingular(
            camelCase(pipelineResourceType) as CamelCase<
              typeof pipelineResourceType
            >
          )
        ]
      : 'resource'

    return (
      <EmptyPage
        icon={resourceTypeToIcon['pipeline']}
        title={`No ${label.pipeline} linked to this ${resourceTypeLabel} yet`}
        subtitle={`
          Add a ${label.pipeline} to your ${resourceTypeLabel} to automate
          its management operations and CI/CD using pre-defined steps
          and also running your own custom commands.
        `}
        description={`
          To add a ${label.pipeline} to your ${resourceTypeLabel},
          click \`ADD ${label.pipeline.toUpperCase()}\`
        `}
        buttonProps={{
          icon: 'plus',
          label: `add ${label.pipeline}`,
          url: joinPaths([
            basePath,
            'pipelines',
            'add',
          ]),
        }}
      />
    )
  }

  const tableSchema = RESOURCE_SCHEMAS['pipelines']

  return (
    <ResourcesSummary
      data={(tableData ?? []).map((data) => {
        const detailsPageUrl = joinPaths([
          basePath,
          'pipelines',
          String(data.id) as ':pipelineId',
        ])
        const namePlain = getResourceName(data)

        return {
          ...data,
          projectId: undefined,
          detailsPageUrl,
          namePlain: namePlain,
          cardHeaderLabel: tableSchema[0].label,
          name: ResourceName({
            name: namePlain,
            resourceType: 'pipelines',
            detailsPageUrl,
            hideDefaultResourceIcon: true,
          }),
          operation_type: data.operation_human_readable,
          created_at: formatDateTime(data.created_at),
          updated_at: formatDateTime(data.updated_at),
        }
      })}
      navigateCallback={navigateCallback}
      pageCount={pageCount}
      isLoading={isLoading}
      pagination={pagination}
      resourceTypeHumanReadable={label.pipeline}
      schema={tableSchema}
      actions={{
        add: true,
        run: true,
        remove: true,
      }}
      onAdd={() =>
        navigate({
          to: joinPaths([
            basePath,
            'pipelines',
            'add',
          ]) as any,
        })
      }
      primaryActionType="add"
    />
  )
}

export { PipelinesSummaryTable }
