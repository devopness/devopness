import React, { useMemo } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { useStaticResourceType } from '@hooks/static'
import { useNavigate, useParams } from '@reach/router'
import { capitalize } from 'lodash'
import path from 'path'

import { TabTableWrapper } from './styled'
import CopyToClipboard from 'src/components/CopyToClipboard'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { ResourceTabs } from 'src/components/ResourceTabs'
import type { Details } from 'src/components/ViewDetails'
import ViewDetails, { DetailsItemTypes } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { EMPTY_CONTENT } from 'src/constants/content'
import { ResourceTypeInAppToResourceTypeInApiMapper } from 'src/constants/resourceTypes'
import type {
  DevopnessResourceType,
  DevopnessResourceTypePlural,
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import type { IconType } from 'src/helpers/iconLoader'
import { IconLoader } from 'src/helpers/iconLoader'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { PipelinesSummaryTable } from 'src/pages/Pipelines/Summary'
import { VariablesSummaryTable } from 'src/pages/Variables/Summary'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import useServer from 'src/services/hooks/server'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

function formatDetailsToComponent(server: ServerData | undefined) {
  if (!isDefined(server)) return []

  const osInfos = server.os_version_code?.split('_')
  const osName = osInfos && osInfos[0]
  const osVersionMajor = osInfos && osInfos[1]
  const osVersionMinor = osInfos && osInfos[2]

  const detailsToComponent: Details[] = [
    {
      category: 'Server',
      items: [
        {
          label: 'Hostname',
          value: server.hostname,
          type: DetailsItemTypes.Text,
        },
        {
          label: 'Provider',
          value: server.provider_name_human_readable,
          type: DetailsItemTypes.Text,
        },
        {
          label: 'OS',
          value: osInfos && (
            <IconLoader
              accessorName={osName as IconType}
              text={capitalize(osName)}
            />
          ),
          type: DetailsItemTypes.Text,
        },
        {
          label: 'OS version',
          value: osInfos && `${osVersionMajor}.${osVersionMinor}`,
          type: DetailsItemTypes.Text,
        },
        {
          label: 'IP',
          value: server.ip_address ? (
            <CopyToClipboard index="ip">{server.ip_address}</CopyToClipboard>
          ) : (
            EMPTY_CONTENT
          ),
          type: DetailsItemTypes.Text,
        },
        {
          label: 'Port',
          value: server.ssh_port,
          type: DetailsItemTypes.Text,
        },
        {
          label: 'Max parallel actions',
          value: server.max_parallel_actions,
          type: DetailsItemTypes.Text,
        },
        {
          label: 'Configuration status',
          value: server.status,
          type: DetailsItemTypes.Text,
        },
      ],
    },
    {
      category: 'Details',
      items: [
        {
          label: 'Last updated',
          value: server.updated_at,
          type: DetailsItemTypes.Date,
        },
        {
          label: 'Created at',
          value: server.created_at,
          type: DetailsItemTypes.Date,
        },
        {
          label: 'Created by',
          value: server.created_by_user?.name,
          type: DetailsItemTypes.Date,
        },
      ],
    },
  ]

  return detailsToComponent
}

type ServerData = SdkModels.Server
type ServerDetailsProps = {
  projectId: string
  environmentId: string
  serverId: string
}

const SETTINGS_BY_RESOURCE_TYPE = {
  server: [
    'pipeline',
    'variable',
  ],
  application: [
    'pipeline',
    'variable',
    'file',
  ],
  service: [
    'pipeline',
    'variable',
    'file',
  ],
} as {
  [key in ResourceType]?: Array<
    Extract<DevopnessResourceType, 'pipeline' | 'variable' | 'file'>
  >
}

function LinkedResourceTable({
  parentResourceTypePlural,
  resourceType,
  parentResourceId,
  showManageButton,
}: {
  parentResourceTypePlural: ResourceTypePlural
  parentResourceId: string
  resourceType: ResourceType
  showManageButton: boolean
}) {
  const navigate = useNavigate()
  const { pagination, currentPage, setPageCount } = usePagination({
    ignoreUrlParams: true,
  })
  const { data, isLoading } = useResourceLinksByLinkType(
    {
      resourceType: parentResourceTypePlural,
      resourceId: int(parentResourceId),
      linkType: 'child',
      page: currentPage,
    },
    {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    }
  )
  const tableData = useMemo(
    () =>
      data
        ?.map((resource) => ({
          type: resource.resource_type as ResourceType,
          ...resource.linked_resource_data,
        }))
        .filter(({ type }) => type === resourceType) ?? [],
    [
      data,
      resourceType,
    ]
  )
  const environmentBasePath = path.join(location.pathname, '..', '..')
  const navigateCallback: Parameters<
    typeof ResourceSummaryTable
  >[0]['navigateCallback'] = (action, rowData) => {
    const action_path_mapper: Record<typeof action, string> = {
      details: path.join(
        environmentBasePath,
        `${resourceType}s`,
        String(rowData.id)
      ),
      deploy: path.join(
        environmentBasePath,
        `${resourceType}s`,
        String(rowData.id),
        'run-pipeline'
      ),
      remove: path.join(
        location.pathname,
        'linked-resources',
        `${resourceType}s`,
        String(rowData.id),
        'unlink'
      ),
      manage: path.join(
        location.pathname,
        'linked-resources',
        'link',
        `${resourceType}s`
      ),
    }
    navigate(action_path_mapper[action], {
      state: {
        [resourceType]: JSON.stringify(rowData),
      },
    })
  }
  return (
    <ResourceSummaryTable
      resourceType={resourceType}
      data={tableData}
      basePath={environmentBasePath}
      navigateCallback={navigateCallback}
      isLoading={isLoading}
      pagination={pagination}
      schema={{
        name: true,
        created_at: true,
        updated_at: true,
        actions: {
          manage: showManageButton,
          deploy: true,
          remove: true,
        },
      }}
    />
  )
}

function Server() {
  const {
    projectId,
    environmentId,
    serverId: resourceId,
  } = useParams<ServerDetailsProps>()
  // TODO: create generic resource details route and extract resourceTypePlural from useParams
  const resourceTypePropPlural = 'servers' satisfies
    | ResourceTypePlural
    | DevopnessResourceTypePlural
  const resourceType =
    ResourceTypeInAppToResourceTypeInApiMapper[resourceTypePropPlural]
  const navigate = useNavigate()
  const { data: staticServerData, isLoading: isLoadingStaticData } =
    useStaticResourceType(resourceType)
  const resourcesCanBeLinkedTo = useMemo(
    () =>
      staticServerData?.can_be_parent_of
        /**
         * TODO: remove this filter when API is able to list ssl certificates from environment
         *
         * @see {@link https://api-docs.devopness.com/#tag/Environments/operation/getEnvironment getEnvironment}
         */
        .filter(({ resource_type }) => resource_type !== 'ssl-certificate')
        .map(
          ({
            resource_type,
            resource_type_human_readable,
            resource_type_human_readable_plural,
            can_be_linked,
          }) => ({
            resourceTypeCanBeLinked: can_be_linked,
            resourceType: resource_type as ResourceType,
            resourceTypeHumanReadablePlural:
              resource_type_human_readable_plural ??
              `${resource_type_human_readable}s`,
          })
        )
        .sort(
          (
            { resourceTypeHumanReadablePlural: left },
            { resourceTypeHumanReadablePlural: right }
          ) => {
            if (left < right) return -1
            if (left > right) return 1
            return 0
          }
        ) ?? [],
    [
      staticServerData,
    ]
  )
  const { server, isLoading: isLoadingResourceData } = useBreadcrumbState(
    useServer(int(resourceId), {
      onSuccess: ({ data: server }) => {
        const isSelfHosted = server.provider_name === 'self-hosted'
        if (!isSelfHosted) return

        const serverFinishedProcess = [
          'running',
          'stopped',
          'restarting',
          'deleted',
          'completed',
          'failed',
        ].includes(server.status)
        if (serverFinishedProcess) return

        const pathToServerSetup = path.join(location.pathname, 'setup')
        navigate(pathToServerSetup)
      },
    })
  )

  if (isLoadingStaticData) return <Loading />

  const tabsData = [
    {
      label: 'details',
      component: isLoadingResourceData ? (
        <Loading />
      ) : (
        <ViewDetails data={formatDetailsToComponent(server?.data)} />
      ),
    },
    SETTINGS_BY_RESOURCE_TYPE[resourceType]?.includes('pipeline') && {
      label: 'pipelines',
      component: (
        <TabTableWrapper>
          <PipelinesSummaryTable
            resourceType={`${resourceType}s`}
            projectId={projectId}
            environmentId={environmentId}
            resourceId={resourceId}
            showOnlyDeployAction
          />
        </TabTableWrapper>
      ),
    },
    ...resourcesCanBeLinkedTo.map(
      ({
        resourceType: childResourceType,
        resourceTypeHumanReadablePlural,
        resourceTypeCanBeLinked,
      }) => ({
        label: resourceTypeHumanReadablePlural,
        component: (
          <TabTableWrapper>
            <LinkedResourceTable
              parentResourceTypePlural={resourceTypePropPlural}
              parentResourceId={resourceId}
              resourceType={childResourceType}
              showManageButton={!!resourceTypeCanBeLinked}
            />
          </TabTableWrapper>
        ),
      })
    ),
    SETTINGS_BY_RESOURCE_TYPE[resourceType]?.includes('variable') && {
      label: 'variables',
      component: (
        <TabTableWrapper>
          <VariablesSummaryTable
            resourceType={`${resourceType}s`}
            projectId={projectId}
            environmentId={environmentId}
            resourceId={resourceId}
            showManageButton
          />
        </TabTableWrapper>
      ),
    },
    SETTINGS_BY_RESOURCE_TYPE[resourceType]?.includes('file') && {
      label: 'configuration files',
      component: (
        <TabTableWrapper>
          <VariablesSummaryTable
            type="file"
            resourceType={`${resourceType}s`}
            projectId={projectId}
            environmentId={environmentId}
            resourceId={resourceId}
            showManageButton
          />
        </TabTableWrapper>
      ),
    },
  ].filter(
    Boolean as unknown as <T>(x: T | undefined | false) => x is T
  ) satisfies Parameters<typeof ResourceTabs>[0]['data']

  return <ResourceTabs data={tabsData} />
}

export default Server
