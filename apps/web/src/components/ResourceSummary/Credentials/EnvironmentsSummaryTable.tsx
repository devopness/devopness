import { useMemo } from 'react'
import type { ResourceSummaryTable } from '@components/ResourceSummaryTable'
import type { ResourceSummaryTableProps } from '@components/ResourceSummaryTable/types'
import { SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { ResourcesSummary } from 'src/components/ResourcesSummary'
import { EmptyPage } from 'src/components/ResourcesSummary/emptyPage'
import { ResourceName } from 'src/components/ResourcesSummary/utils'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import usePagination from 'src/hooks/usePagination'
import { useResource } from 'src/hooks/useResource'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import { joinPaths } from 'src/utils/joinPaths'
import { formatDateTime } from 'src/utils/timeFormatters'

type EnvironmentsSummaryTableProps = {
  credentialId: number
  organizationId: string
}

function EnvironmentsSummaryTable({
  credentialId,
  organizationId,
}: EnvironmentsSummaryTableProps) {
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })

  const {
    data,
    pageCount,
    isLoading: isLoadingChildren,
  } = useResourceLinksByLinkType(
    {
      resourceId: credentialId,
      resourceType: 'credentials',
      linkedResourceType: 'environment',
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
    resourceId: credentialId,
    resourceTypePlural: 'credentials',
  })

  const resourceData = resourceHookData['credentials']

  const isLoading = resourceData?.isLoading || isLoadingChildren

  const linkUrl = `/@${organizationId}/credentials/${credentialId}/environments/link`

  const navigateCallback: Parameters<
    typeof ResourceSummaryTable
  >[0]['navigateCallback'] = (action, rowData) => {
    if (action === 'link') {
      navigate({ to: linkUrl })
      return
    }

    if (action === 'unlink') {
      const unlinkUrl = `/@${organizationId}/credentials/${credentialId}/environments/${rowData.id}/unlink`
      navigate({
        to: unlinkUrl,
      })
    }
  }

  const tableData = useMemo(
    () =>
      data?.map((resource: SdkModels.ResourceLinkRelation) => {
        const linkedResourceData = resource.linked_resource_data

        const detailsPageUrl = joinPaths([
          '/projects',
          String(linkedResourceData.project_id ?? '') as ':projectId',
          'environments',
          String(linkedResourceData.id) as ':environmentId',
        ])

        const formattedEnvironment = ResourceName({
          resourceType: 'environments',
          name: linkedResourceData.name,
          detailsPageUrl,
        })

        const formattedProject = ResourceName({
          resourceType: 'projects',
          name: linkedResourceData.project_name,
          detailsPageUrl: `/projects/${linkedResourceData.project_id}`,
        })

        return {
          id: linkedResourceData.id,
          name: formattedEnvironment,
          project: formattedProject,
          linked_at: formatDateTime(resource.updated_at),
        }
      }) ?? [],
    [
      data,
    ]
  )

  const environmentsSchema: ResourceSummaryTableProps['schema'] = useMemo(
    () => [
      {
        name: 'name',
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

  if (!isLoading && !tableData?.length) {
    return (
      <EmptyPage
        icon={resourceTypeToIcon.environment}
        title={`No ${label.environment} is linked to this ${label.credential}`}
        subtitle={`Link an ${label.environment} to this ${label.credential} so you can use it to manage resources.`}
        description={`
          To link an ${label.environment} to this ${label.credential}, click
          \`LINK ${label.environment.toUpperCase()}\`
        `}
        buttonProps={{
          icon: 'link',
          label: `link ${label.environment.toLowerCase()}`,
          url: linkUrl,
        }}
      />
    )
  }

  return (
    <ResourcesSummary
      navigateCallback={navigateCallback}
      data={tableData}
      pageCount={pageCount}
      isLoading={isLoading}
      pagination={pagination}
      schema={environmentsSchema}
      resourceTypeHumanReadable={label.environment}
      actions={{
        link: true,
        unlink: true,
      }}
      primaryActionType="link"
      onLink={() => navigate({ to: linkUrl as any })}
    />
  )
}

export { EnvironmentsSummaryTable }
