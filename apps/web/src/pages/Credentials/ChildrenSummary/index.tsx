import React, { useMemo } from 'react'

import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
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
import {
  EmptyPage,
  resourceTypePluralToDescription,
} from 'src/pages/Resources/Summary/emptyPage'
import { getResourceId, ResourceName } from 'src/pages/Resources/Summary/utils'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName, isResourceTypePlural } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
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
  const basePath =
    location.pathname as '/projects/:projectId/environments/:environments/:resourceType/:resourceId'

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

  const tableData = useMemo(
    () =>
      data?.map((resource) => {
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

        return {
          ...summaryFields,
          id: undefined,
          name: ResourceName({
            resourceType: `${resource.resource_type as ResourceType}s`,
            name: getResourceName(summaryFields as any),
            detailsPageUrl: joinPaths([
              basePath,
              '../..',
              `${resource.resource_type as ResourceType}s`,
              String(getResourceId(summaryFields as any)) as ':resourceId',
            ]),
          }),
          created_at: formatDateTime(summaryFields.created_at),
          updated_at: formatDateTime(summaryFields.updated_at),
        }
      }) ?? [],
    [
      data,
      basePath,
    ]
  )

  if (!isLoading && tableData.length === 0) {
    if (
      !isResourceTypePlural(resourceTypePlural) ||
      resourceTypePlural !== 'credentials'
    ) {
      const resourceTypeHumanReadable = isResourceTypePlural(resourceTypePlural)
        ? formatResourceTypePluralToHumanReadable(resourceTypePlural)
        : 'Resource'
      const resourceTypeIcon = isResourceTypePlural(resourceTypePlural)
        ? resourceTypeToIcon[formatTextToSingular(resourceTypePlural)] ?? ''
        : ''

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
          subtitle={`Add an ${label.application} to this ${label.environment} so you and your team can ${resourceTypePluralToDescription.applications}`}
          description={`
            To add an ${label.application} using this ${label.credential}, click
            \`ADD ${label.application.toUpperCase()}\`
          `}
          buttonProps={{
            icon: 'plus',
            label: `add ${label.application.toLowerCase()}`,
            url: joinPaths([
              basePath,
              '../..',
              'applications',
              'add',
              `?credential-id=${resourceId}&credential-provider=${credential.provider.code}`,
            ]),
          }}
        />
      )
    }

    return (
      <EmptyPage
        icon={resourceTypeToIcon.credential}
        title={`No ${label.server}, ${label.network} or ${label.subnet} are currently using this ${label.credential}`}
        subtitle={`
          Add ${label.cloudProvider} resources to this ${label.environment}
          so you and your team can manage and deploy them using Devopness
          web interface or through automated workflows.
        `}
        description={`
          To add a ${label.server} using this ${label.credential}, click
          \`ADD ${label.server.toUpperCase()}\`
        `}
        buttonProps={{
          icon: 'plus',
          label: `add ${label.server.toLowerCase()}`,
          url: joinPaths([
            basePath,
            '../..',
            'servers',
            'add',
            `?credential-id=${resourceId}&credential-provider=${credential.provider.code}`,
          ]),
        }}
      />
    )
  }

  return (
    <ResourceSummaryTable
      navigateCallback={() => {}}
      data={tableData}
      pageCount={pageCount}
      isLoading={isLoading}
      pagination={pagination}
      schema={RESOURCE_SCHEMAS.children}
    />
  )
}

export { ChildrenSummaryTable }
