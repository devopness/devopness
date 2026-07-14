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
import { useNetwork } from 'src/services/hooks/network/network'
import { isDefined } from 'src/utils/type-guards'

function NetworkDetails() {
  const { tabAnchor, setTabAnchor } = useTabAnchor('details')
  const { projectId, environmentId, networkId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/networks/$networkId/',
  })
  const { data: network, isLoading } = useNetwork(Number(networkId))
  const { data: staticResourceData } = useStaticResourceType('networks')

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
    network: SdkModels.Network | undefined
  ): DetailsDataProps[] => {
    if (!network) return []

    const detailsToComponent: DetailsDataProps[] = [
      {
        label: 'Network',
        items: [
          resourceDataToDetails.name(network),
          resourceDataToDetails.provider_name_human_readable(network),
          resourceDataToDetails.network_region(network),
          resourceDataToDetails.cidr_block(network),
          resourceDataToDetails.credential(network),
        ],
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(network),
          resourceDataToDetails.created_at(network),
          resourceDataToDetails.updated_at(network),
          resourceDataToDetails.created_by_user(network),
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
          <ViewDetails
            navigationComponent={NavigationLink}
            data={formatDetailsToComponent(network)}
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
            linkType="parent"
            parentResourceType="networks"
            parentResourceId={String(networkId)}
            resourceType="subnet"
            showManageButton={true}
            manageButtonUrl={`/projects/${projectId}/environments/${environmentId}/subnets/add`}
            manageButtonText="add subnet"
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
  ]

  if (isLoading) {
    return <Loading />
  }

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
        setTabAnchor(tabData.tabId)
      }}
    />
  )
}

export { NetworkDetails }
