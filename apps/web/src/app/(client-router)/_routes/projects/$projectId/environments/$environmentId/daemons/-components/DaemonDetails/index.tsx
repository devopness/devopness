import { useMemo } from 'react'
import { LinkedResourceTable } from '@components/Resources/Details'
import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import type { SdkModels } from '@devopness/sdk-js'
import { Tabs } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useParams } from '@tanstack/react-router'
import { PipelinesSummaryTable } from 'src/components/ResourceSummary/Pipelines'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useDaemon } from 'src/services/hooks/daemon'
import { isDefined } from 'src/utils/type-guards'

function DaemonDetails() {
  const { projectId, environmentId, daemonId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/daemons/$daemonId/',
  })
  const { data: daemon, isLoading } = useDaemon(daemonId)
  const { data: staticResourceData } = useStaticResourceType('daemons')

  const resourceSupportedOperations = useMemo(
    () =>
      staticResourceData?.supported_operations
        .map(({ operation }) => operation)
        .filter(isDefined) ?? [],
    [
      staticResourceData,
    ]
  )

  const formatDetailsToComponent = (
    daemon: SdkModels.Daemon | undefined
  ): Details[] => {
    if (!daemon) return []

    const detailsToComponent: Details[] = [
      {
        label: 'Daemon',
        items: [
          resourceDataToDetails.name(daemon),
          resourceDataToDetails.working_directory(daemon),
          resourceDataToDetails.command(daemon),
          resourceDataToDetails.run_as_user(daemon),
          resourceDataToDetails.process_count(daemon),
          resourceDataToDetails.is_auto_generated(daemon),
        ],
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(daemon),
          resourceDataToDetails.created_at(daemon),
          resourceDataToDetails.updated_at(daemon),
          resourceDataToDetails.created_by_user(daemon),
        ],
      },
    ]

    return detailsToComponent
  }

  const tabsData = [
    {
      tabId: 'details',
      label: 'Details',
      component: (
        <TabTableWrapper>
          <ViewDetails data={formatDetailsToComponent(daemon)} />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'pipelines',
      label: 'Pipelines',
      component: (
        <TabTableWrapper>
          <PipelinesSummaryTable
            resourceType="daemons"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(daemonId)}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'servers',
      label: 'Servers',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="child"
            parentResourceType="daemons"
            parentResourceId={String(daemonId)}
            resourceType="server"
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
            linkType="child"
            parentResourceType="daemons"
            parentResourceId={String(daemonId)}
            resourceType="application"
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
            linkType="child"
            parentResourceType="daemons"
            parentResourceId={String(daemonId)}
            resourceType="service"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
  ]

  const tabAnchor = location.hash.slice(1)
  const tabAnchorIndex = Math.max(
    tabsData.findIndex(({ tabId }) => tabId === tabAnchor),
    0
  )

  if (isLoading || !daemon) return <Loading />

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

export { DaemonDetails }
