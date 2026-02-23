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
import useSshKey from 'src/services/hooks/sshKey'
import { isDefined } from 'src/utils/type-guards'

function SshKeyDetails() {
  const { projectId, environmentId, sshKeyId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/ssh-keys/$sshKeyId/',
  })
  const { data: sshKey, isLoading } = useSshKey(sshKeyId)
  const { data: staticResourceData } = useStaticResourceType('ssh-keys')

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
    sshKey: SdkModels.SshKey | undefined
  ): Details[] => {
    if (!sshKey) return []

    const detailsToComponent: Details[] = [
      {
        label: 'SSH Key',
        items: [
          resourceDataToDetails.name(sshKey),
          resourceDataToDetails.fingerprint(sshKey),
        ],
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(sshKey),
          resourceDataToDetails.created_at(sshKey),
          resourceDataToDetails.updated_at(sshKey),
          resourceDataToDetails.created_by_user(sshKey),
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
          <ViewDetails data={formatDetailsToComponent(sshKey)} />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'pipelines',
      label: 'Pipelines',
      component: (
        <TabTableWrapper>
          <PipelinesSummaryTable
            resourceType="ssh-keys"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(sshKeyId)}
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
            parentResourceType="ssh-keys"
            parentResourceId={String(sshKeyId)}
            resourceType="server"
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

  if (isLoading || !sshKey) return <Loading />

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

export { SshKeyDetails }
