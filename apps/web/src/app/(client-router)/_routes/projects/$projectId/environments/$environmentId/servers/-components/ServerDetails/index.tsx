import { useEffect, useMemo } from 'react'
import { LinkedResourceTable } from '@components/Resources/Details'
import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import type { SdkModels } from '@devopness/sdk-js'
import { Tabs } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useNavigate, useParams } from '@tanstack/react-router'
import { FilesSummaryTable } from 'src/components/ResourceSummary/ConfigurationFiles'
import { PipelinesSummaryTable } from 'src/components/ResourceSummary/Pipelines'
import { VariablesSummaryTable } from 'src/components/ResourceSummary/Variables'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import useServer from 'src/services/hooks/server/server'
import { isDefined } from 'src/utils/type-guards'

function ServerDetails() {
  const navigate = useNavigate()
  const { projectId, environmentId, serverId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/servers/$serverId/',
  })
  const { data: server, isLoading } = useServer(Number(serverId))
  const { data: staticResourceData } = useStaticResourceType('servers')

  const resourceSupportedOperations = useMemo(
    () =>
      staticResourceData?.supported_operations
        .map(({ operation }) => operation)
        .filter(isDefined) ?? [],
    [
      staticResourceData,
    ]
  )

  // Redirect self-hosted servers to connect page if not yet processed
  useEffect(() => {
    if (!isDefined(server)) return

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

    navigate({
      to: `/projects/${projectId}/environments/${environmentId}/servers/${serverId}/connect`,
    })
  }, [
    server,
    projectId,
    environmentId,
    serverId,
    navigate,
  ])

  const formatDetailsToComponent = (
    server: SdkModels.Server | undefined
  ): Details[] => {
    if (!server) return []

    const detailsToComponent: Details[] = [
      {
        label: 'Server',
        items: [
          resourceDataToDetails.name(server),
          resourceDataToDetails.provider_name_human_readable(server),
          resourceDataToDetails.server_region(server),
          resourceDataToDetails.ip_address(server),
          resourceDataToDetails.ssh_port(server),
          resourceDataToDetails.credential(server),
          resourceDataToDetails.server_instance_type(server),
          resourceDataToDetails.server_storage_size(server),
          resourceDataToDetails.os_version_code(server),
          resourceDataToDetails.max_parallel_actions(server),
          resourceDataToDetails.status(server),
        ],
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(server),
          resourceDataToDetails.created_at(server),
          resourceDataToDetails.updated_at(server),
          resourceDataToDetails.created_by_user(server),
        ],
      },
    ]

    return detailsToComponent
  }

  const tabsData = [
    {
      tabId: 'details',
      label: 'details',
      component: (
        <TabTableWrapper>
          <ViewDetails data={formatDetailsToComponent(server)} />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'pipelines',
      label: 'pipelines',
      component: (
        <TabTableWrapper>
          <PipelinesSummaryTable
            resourceType="servers"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(serverId)}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'subnets',
      label: 'Subnets',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="child"
            parentResourceType="servers"
            parentResourceId={String(serverId)}
            resourceType="subnet"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'applications',
      label: 'Applications',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="servers"
            parentResourceId={String(serverId)}
            resourceType="application"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'virtual-hosts',
      label: 'Virtual Hosts',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="servers"
            parentResourceId={String(serverId)}
            resourceType="virtual-host"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'ssl-certificates',
      label: 'SSL certificates',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="servers"
            parentResourceId={String(serverId)}
            resourceType="ssl-certificate"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'daemons',
      label: 'Daemons',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="servers"
            parentResourceId={String(serverId)}
            resourceType="daemon"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'services',
      label: 'Services',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="servers"
            parentResourceId={String(serverId)}
            resourceType="service"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'cron-jobs',
      label: 'Cron Jobs',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="servers"
            parentResourceId={String(serverId)}
            resourceType="cronjob"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'network-rules',
      label: 'Network Rules',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="servers"
            parentResourceId={String(serverId)}
            resourceType="network-rule"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'ssh-keys',
      label: 'SSH Keys',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="servers"
            parentResourceId={String(serverId)}
            resourceType="ssh-key"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'variables',
      label: 'variables',
      component: (
        <TabTableWrapper>
          <VariablesSummaryTable
            resourceType="servers"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(serverId)}
          />
        </TabTableWrapper>
      ),
    },
  ]

  if (isLoading) {
    return <Loading />
  }

  const tabAnchor = location.hash.slice(1)
  const tabAnchorIndex = Math.max(
    tabsData.findIndex(({ tabId }) => tabId === tabAnchor),
    0
  )

  return (
    <Tabs
      data={tabsData}
      currentTabIndex={tabAnchorIndex}
      onTabClick={({ index }) => {
        const tabData = tabsData.at(index)
        if (!isDefined(tabData)) return
        location.hash = `#${tabData.tabId}`
      }}
    />
  )
}

export { ServerDetails }
