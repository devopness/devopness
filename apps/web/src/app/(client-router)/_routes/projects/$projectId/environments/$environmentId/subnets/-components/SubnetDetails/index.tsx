import { useMemo } from 'react'
import { LinkedResourceTable } from '@components/Resources/Details'
import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import { Tabs } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useParams } from '@tanstack/react-router'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useTabAnchor } from 'src/hooks/useTabAnchor'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import { isDefined } from 'src/utils/type-guards'

function SubnetDetails() {
  const { tabAnchor, setTabAnchor } = useTabAnchor('details')
  const { projectId, environmentId, subnetId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/subnets/$subnetId/',
  })
  const { data: subnet, isLoading } = useSubnet(Number(subnetId))
  const { data: staticResourceData } = useStaticResourceType('subnets')

  // Fetch parent network for this subnet
  const { data: parentNetworks } = useResourceLinksByLinkType({
    resourceType: 'subnets',
    resourceId: Number(subnetId),
    linkType: 'parent', // API 'parent' linkType gets parent resources
    page: 1,
  })

  // Merge network data into subnet object
  const subnetWithNetwork = useMemo(() => {
    if (!subnet) return undefined

    // Find the network from parent links
    const networkLink = parentNetworks?.find(
      (link) => link.resource_type === 'network'
    )

    if (networkLink?.linked_resource_data) {
      return {
        ...subnet,
        network: networkLink.linked_resource_data,
      }
    }

    return subnet
  }, [
    subnet,
    parentNetworks,
  ])

  const resourceSupportedOperations = useMemo(
    () =>
      staticResourceData?.supported_operations
        .map(({ operation }) => operation)
        .filter(isDefined) ?? [],
    [
      staticResourceData,
    ]
  )

  const formatDetailsToComponent = (subnet: any | undefined): Details[] => {
    if (!subnet) return []

    const detailsToComponent: Details[] = [
      {
        label: 'Subnet',
        items: [
          resourceDataToDetails.name(subnet),
          resourceDataToDetails.network(subnet),
          resourceDataToDetails.type(subnet),
          resourceDataToDetails.subnet_zone(subnet),
          resourceDataToDetails.cidr_block(subnet),
        ],
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(subnet),
          resourceDataToDetails.created_at(subnet),
          resourceDataToDetails.updated_at(subnet),
          resourceDataToDetails.created_by_user(subnet),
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
          <ViewDetails data={formatDetailsToComponent(subnetWithNetwork)} />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'servers',
      label: 'Servers',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="subnets"
            parentResourceId={String(subnetId)}
            resourceType="server"
            showManageButton={true}
            manageButtonUrl={`/projects/${projectId}/environments/${environmentId}/servers/add`}
            manageButtonText="add server"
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

  if (isLoading || !subnet) return <Loading />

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

export { SubnetDetails }
