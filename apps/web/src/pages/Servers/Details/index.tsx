import React, { useMemo, useState } from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { useStaticResourceType } from '@hooks/static'
import { useNavigate, useParams } from '@reach/router'
import path from 'path'

import { TabTableWrapper } from './styled'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { ResourceTabs } from 'src/components/ResourceTabs'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { resourceTypePluralToSdkModel } from 'src/constants/resourceTypes'
import type {
  DevopnessResourceType,
  DevopnessResourceTypePlural,
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import useBreadcrumbState from 'src/hooks/breadcrumb/useBreadcrumbState'
import usePagination from 'src/hooks/usePagination'
import { FilesSummaryTable } from 'src/pages/ConfigurationFiles/Summary'
import { PipelinesSummaryTable } from 'src/pages/Pipelines/Summary'
import { VariablesSummaryTable } from 'src/pages/Variables/Summary'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import useServer from 'src/services/hooks/server'
import int from 'src/utils/int'
import { getOsInfoFromVersionCode } from 'src/utils/resourceType'
import { formatDateTime } from 'src/utils/timeFormatters'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

function formatDetailsToComponent(server: ServerData | undefined) {
  if (!isDefined(server)) return []

  const OS_WITHOUT_MINOR = [
    'centos_7',
  ] satisfies Array<`${SdkModels.CloudOsVersionCode}`>

  const { name, version } = isDefined(server.os_version_code)
    ? getOsInfoFromVersionCode(
        (
          OS_WITHOUT_MINOR as unknown as TypeGuardReadonlyArray<
            (typeof OS_WITHOUT_MINOR)[number]
          >
        ).includes(server.os_version_code)
          ? `${server.os_version_code}_noMinor`
          : server.os_version_code
      )
    : ({ name: '', version: { major: '', minor: '' } } as const)

  const detailsToComponent: React.ComponentPropsWithoutRef<
    typeof ViewDetails
  >['data'] = [
    {
      label: 'Server',
      items: [
        {
          label: 'Hostname',
          value: server.hostname,
        },
        {
          label: 'Provider',
          value: server.provider_name_human_readable,
        },
        {
          label: 'OS',
          icon: name,
          value: `${name}:${version.major}${
            version.minor === 'noMinor' ? '' : `.${version.minor}`
          }`,
        },
        {
          label: 'IP',
          value: server.ip_address,
          copyToClipboard: true,
        },
        {
          label: 'Port',
          value: server.ssh_port,
        },
        {
          label: 'Max parallel actions',
          value: server.max_parallel_actions,
        },
        {
          label: 'Configuration status',
          value: server.status,
        },
      ],
    },
    {
      label: 'Details',
      items: [
        {
          label: 'Last updated',
          value: formatDateTime(server.updated_at),
        },
        {
          label: 'Created at',
          value: formatDateTime(server.created_at),
        },
        {
          label: 'Created by',
          value: server.created_by_user?.name,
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
      basePath={path.join(environmentBasePath, `${resourceType}s`)}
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
  const resourceType = resourceTypePluralToSdkModel[resourceTypePropPlural]
  const navigate = useNavigate()
  const { data: staticServerData, isLoading: isLoadingStaticData } =
    useStaticResourceType(resourceTypePropPlural)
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

  const [
    tabIndex,
    setTabIndex,
  ] = useState(0)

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
          <FilesSummaryTable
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

  return (
    <ResourceTabs
      data={tabsData}
      currentTabIndex={tabIndex}
      onTabClick={({ index }) => setTabIndex(index)}
    />
  )
}

export default Server
