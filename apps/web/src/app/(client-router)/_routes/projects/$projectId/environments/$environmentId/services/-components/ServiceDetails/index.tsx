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
import { FilesSummaryTable } from 'src/components/ResourceSummary/ConfigurationFiles'
import { VariablesSummaryTable } from 'src/components/ResourceSummary/Variables'
import { useTabAnchor } from 'src/hooks/useTabAnchor'
import { useService } from 'src/services/hooks/service'
import { isDefined } from 'src/utils/type-guards'

function ServiceDetails() {
  const { tabAnchor, setTabAnchor } = useTabAnchor('details')
  const { projectId, environmentId, serviceId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/services/$serviceId/',
  })
  const { data: service, isLoading } = useService(serviceId)
  const { data: staticResourceData } = useStaticResourceType('services')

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
    service: SdkModels.Service | undefined
  ): DetailsDataProps[] => {
    if (!service) return []

    const detailsToComponent: DetailsDataProps[] = [
      {
        label: 'Service',
        items: [
          resourceDataToDetails.name(service),
          resourceDataToDetails.version(service),
          resourceDataToDetails.description(service),
          resourceDataToDetails.is_auto_generated(service),
        ],
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(service),
          resourceDataToDetails.created_at(service),
          resourceDataToDetails.updated_at(service),
          resourceDataToDetails.created_by_user(service),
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
            data={formatDetailsToComponent(service)}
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
            parentResourceType="services"
            parentResourceId={String(serviceId)}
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
            linkType="parent"
            parentResourceType="services"
            parentResourceId={String(serviceId)}
            resourceType="application"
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
            parentResourceType="services"
            parentResourceId={String(serviceId)}
            resourceType="daemon"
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
            resourceType="services"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(serviceId)}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'files',
      label: 'Configuration Files',
      component: (
        <TabTableWrapper>
          <FilesSummaryTable
            resourceType="services"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(serviceId)}
          />
        </TabTableWrapper>
      ),
    },
  ]

  const tabAnchorIndex = Math.max(
    tabsData.findIndex(({ tabId }) => tabId === tabAnchor),
    0
  )

  if (isLoading || !service) return <Loading />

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

export { ServiceDetails }
