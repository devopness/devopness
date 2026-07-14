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
import { useNetworkRule } from 'src/services/hooks/networkRule'
import { isDefined } from 'src/utils/type-guards'

function NetworkRuleDetails() {
  const { tabAnchor, setTabAnchor } = useTabAnchor('details')
  const { projectId, environmentId, networkRuleId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/network-rules/$networkRuleId/',
  })
  const { data: networkRule, isLoading } = useNetworkRule(networkRuleId)
  const { data: staticResourceData } = useStaticResourceType('network-rules')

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
    networkRule: SdkModels.NetworkRule | undefined
  ): DetailsDataProps[] => {
    if (!networkRule) return []

    const detailsToComponent: DetailsDataProps[] = [
      {
        label: 'Network Rule',
        items: [
          resourceDataToDetails.name(networkRule),
          {
            label: 'CIDR block',
            value: networkRule.cidr_block,
          },
          {
            label: 'Port',
            value: String(networkRule.port),
          },
          {
            label: 'Protocol',
            value: networkRule.protocol,
          },
          {
            label: 'Direction',
            value: networkRule.direction,
          },
          resourceDataToDetails.is_auto_generated(networkRule),
        ],
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(networkRule),
          resourceDataToDetails.created_at(networkRule),
          resourceDataToDetails.updated_at(networkRule),
          resourceDataToDetails.created_by_user(networkRule),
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
            data={formatDetailsToComponent(networkRule)}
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
            parentResourceType="network-rules"
            parentResourceId={String(networkRuleId)}
            resourceType="server"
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

  if (isLoading || !networkRule) return <Loading />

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

export { NetworkRuleDetails }
