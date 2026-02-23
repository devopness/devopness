import { useMemo } from 'react'
import { LinkedResourceTable } from '@components/Resources/Details'
import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import type { SdkModels } from '@devopness/sdk-js'
import { Tabs } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useParams } from '@tanstack/react-router'
import { PipelinesSummaryTable } from 'src/components/ResourceSummary/Pipelines'
import { VariablesSummaryTable } from 'src/components/ResourceSummary/Variables'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useVirtualHost } from 'src/services/hooks/virtualHost'
import { isDefined } from 'src/utils/type-guards'

function VirtualHostDetails() {
  const { projectId, environmentId, virtualHostId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/virtual-hosts/$virtualHostId/',
  })
  const { data: virtualHost, isLoading } = useVirtualHost(virtualHostId)
  const { data: staticResourceData } = useStaticResourceType('virtual-hosts')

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
    virtualHost: SdkModels.VirtualHost | undefined
  ): Details[] => {
    if (!virtualHost) return []

    const detailsToComponent: Details[] = [
      {
        label: 'Virtual Host',
        items: [
          resourceDataToDetails.name(virtualHost),
          resourceDataToDetails.type(virtualHost),
          resourceDataToDetails.ssl_certificate(virtualHost),
          resourceDataToDetails.application(virtualHost),
          resourceDataToDetails.root_directory(virtualHost),
          resourceDataToDetails.application_listen_address(virtualHost),
        ],
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(virtualHost),
          resourceDataToDetails.created_at(virtualHost),
          resourceDataToDetails.updated_at(virtualHost),
          resourceDataToDetails.created_by_user(virtualHost),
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
          <ViewDetails data={formatDetailsToComponent(virtualHost)} />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'pipelines',
      label: 'Pipelines',
      component: (
        <TabTableWrapper>
          <PipelinesSummaryTable
            resourceType="virtual-hosts"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(virtualHostId)}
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
            parentResourceType="virtual-hosts"
            parentResourceId={String(virtualHostId)}
            resourceType="server"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'ssl-certificates',
      label: 'SSL Certificates',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="child"
            parentResourceType="virtual-hosts"
            parentResourceId={String(virtualHostId)}
            resourceType="ssl-certificate"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'variables',
      label: 'Variables',
      component: (
        <TabTableWrapper>
          <VariablesSummaryTable
            resourceType="virtual-hosts"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(virtualHostId)}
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

  if (isLoading || !virtualHost) return <Loading />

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

export { VirtualHostDetails }
