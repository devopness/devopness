import { useMemo } from 'react'
import { LinkedResourceTable } from '@components/Resources/Details'
import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import type { SdkModels } from '@devopness/sdk-js'
import {
  ViewDetailsLoading as Loading,
  Tabs,
  ViewDetails,
} from '@devopness/ui-react'
import type { DetailsDataProps } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useParams } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { useTabAnchor } from 'src/hooks/useTabAnchor'
import { useDaemon } from 'src/services/hooks/daemon'
import { isDefined } from 'src/utils/type-guards'

function DaemonDetails() {
  const { tabAnchor, setTabAnchor } = useTabAnchor('details')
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
  ): DetailsDataProps[] => {
    if (!daemon) return []

    const detailsToComponent: DetailsDataProps[] = [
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
          <ViewDetails
            navigationComponent={NavigationLink}
            data={formatDetailsToComponent(daemon)}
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
        setTabAnchor(tabData.tabId)
      }}
    />
  )
}

export { DaemonDetails }
