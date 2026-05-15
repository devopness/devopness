import { useMemo } from 'react'
import type { ResourceSummaryTableProps } from '@components/ResourceSummaryTable/types'
import { SdkModels } from '@devopness/sdk-js'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { EmptyPage } from 'src/components/ResourcesSummary/emptyPage'
import {
  getResourceId,
  ResourceName,
} from 'src/components/ResourcesSummary/utils'
import type { ResourceType } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToHumanReadable,
  resourceTypeHumanReadable as label,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { formatTextToSingular } from 'src/helpers/format'
import usePagination from 'src/hooks/usePagination'
import { useResource } from 'src/hooks/useResource'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName, isResourceTypePlural } from 'src/utils/resourceType'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

type ChildrenSummaryTableProps = Pick<
  RouteParams,
  'resourceTypePlural' | 'resourceId'
>

function ChildrenSummaryTable({
  resourceTypePlural,
  resourceId,
}: ChildrenSummaryTableProps) {
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })
  const {
    data,
    pageCount,
    isLoading: isLoadingChildren,
  } = useResourceLinksByLinkType(
    {
      resourceType: resourceTypePlural,
      resourceId: int(resourceId),
      linkType: 'child',
      page: currentPage,
    },
    {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    }
  )
  const resourceHookData = useResource({
    resourceTypePlural,
    resourceId: int(resourceId),
  })
  const resourceData = isResourceTypePlural(resourceTypePlural)
    ? resourceHookData[resourceTypePlural]
    : undefined

  const isLoading = resourceData?.isLoading || isLoadingChildren

  const usedBySchema: ResourceSummaryTableProps['schema'] = useMemo(
    () => [
      {
        name: 'name',
        header: 'resource',
        label: 'Resource',
      },
      {
        name: 'environment',
        header: 'environment',
        label: 'Environment',
      },
      {
        name: 'project',
        header: 'project',
        label: 'Project',
      },
      {
        name: 'linked_at',
        header: 'linked at',
        label: 'Linked At',
      },
    ],
    []
  )

  const tableData = useMemo(
    () =>
      data?.map((resource: SdkModels.ResourceLinkRelation) => {
        const summaryFields = {
          ...resource.linked_resource_data,
          ...resource.linked_resource_data.summary_fields?.reduce(
            (schema, { field_name, value }) => ({
              ...schema,
              [field_name]: value,
            }),
            {}
          ),
        }

        const linkedResourceData = resource.linked_resource_data

        const detailsPageUrl = joinPaths([
          '/projects',
          String(linkedResourceData.project_id ?? '') as ':projectId',
          'environments',
          String(linkedResourceData.environment_id ?? '') as ':environmentId',
          `${resource.resource_type as ResourceType}s`,
          String(getResourceId(summaryFields as any)) as ':resourceId',
        ])

        const formattedResource = ResourceName({
          resourceType: `${resource.resource_type as ResourceType}s`,
          name: getResourceName(summaryFields as any),
          detailsPageUrl,
        })

        const formattedEnvironment = ResourceName({
          resourceType: 'environments',
          name: linkedResourceData.environment_name ?? null,
          detailsPageUrl: joinPaths([
            '/projects',
            String(linkedResourceData.project_id ?? '') as ':projectId',
            'environments',
            String(linkedResourceData.environment_id ?? '') as ':environmentId',
          ]),
        })

        const formattedProject = ResourceName({
          resourceType: 'projects',
          name: linkedResourceData.project_name,
          detailsPageUrl: `/projects/${linkedResourceData.project_id}`,
        })

        return {
          ...summaryFields,
          id: `${linkedResourceData.id}-${resource.resource_type}`,
          name: formattedResource,
          environment: formattedEnvironment,
          project: formattedProject,
          linked_at: formatDateTime(resource.updated_at),
        }
      }) ?? [],
    [
      data,
    ]
  )

  if (!isLoading && !tableData?.length) {
    if (
      !isResourceTypePlural(resourceTypePlural) ||
      resourceTypePlural !== 'credentials'
    ) {
      const resourceTypeHumanReadable = isResourceTypePlural(resourceTypePlural)
        ? formatResourceTypePluralToHumanReadable(resourceTypePlural)
        : 'Resource'
      const resourceTypeIcon = isResourceTypePlural(resourceTypePlural)
        ? (resourceTypeToIcon[formatTextToSingular(resourceTypePlural)] ?? '')
        : undefined

      return (
        <EmptyPage
          icon={resourceTypeIcon}
          title={`No Resource is currently using this ${resourceTypeHumanReadable}`}
          buttonProps={{
            disabled: true,
            icon: 'plus',
            label: `add resource`,
            url: '#',
          }}
        />
      )
    }

    const credential = resourceData?.data

    if (!isDefined(credential) || !('provider' in credential)) {
      return (
        <EmptyPage
          icon={resourceTypeToIcon.credential}
          title={`No Resource is currently using this ${label.credential}`}
          buttonProps={{
            disabled: true,
            icon: 'plus',
            label: `add resource`,
            url: '#',
          }}
        />
      )
    }

    if (credential.provider.type === 'source_provider') {
      return (
        <EmptyPage
          icon={resourceTypeToIcon.credential}
          title={`No ${label.application} is currently using this ${label.credential}`}
          subtitle={`Link this ${label.credential} to an ${label.environment} first, then add ${label.applications} that use it.`}
          buttonProps={{
            disabled: true,
            icon: 'plus',
            label: `add ${label.application.toLowerCase()}`,
            url: '#',
          }}
        />
      )
    }

    return (
      <EmptyPage
        icon={resourceTypeToIcon.credential}
        title={`No cloud resources are currently using this ${label.credential}`}
        subtitle={`Link this ${label.credential} to an ${label.environment} first, then add cloud resources that use it.`}
        buttonProps={{
          disabled: true,
          icon: 'plus',
          label: `add ${label.server.toLowerCase()}`,
          url: '#',
        }}
      />
    )
  }

  const credential = resourceData?.data
  const isSourceProvider =
    isDefined(credential) &&
    'provider' in credential &&
    credential.provider.type === 'source_provider'

  const resourceTypeHumanReadableNoun = isSourceProvider
    ? label.application
    : label.server

  return (
    <ResourcesSummary
      navigateCallback={() => {}}
      data={tableData}
      pageCount={pageCount}
      isLoading={isLoading}
      pagination={pagination}
      schema={usedBySchema}
      resourceTypeHumanReadable={resourceTypeHumanReadableNoun}
    />
  )
}

export { ChildrenSummaryTable }
