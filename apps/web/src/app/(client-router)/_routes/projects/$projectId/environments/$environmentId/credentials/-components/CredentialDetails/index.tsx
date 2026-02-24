import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import type { SdkModels } from '@devopness/sdk-js'
import { Tabs } from '@devopness/ui-react'
import { useParams } from '@tanstack/react-router'
import { ChildrenSummaryTable } from 'src/components/ResourceSummary/Credentials/ChildrenSummaryTable'
import { PipelinesSummaryTable } from 'src/components/ResourceSummary/Pipelines'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useCredential } from 'src/services/hooks/credentials'
import { isDefined } from 'src/utils/type-guards'

function CredentialDetails() {
  const { projectId, environmentId, credentialId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/credentials/$credentialId/',
  })
  const { data: credential, isLoading } = useCredential(credentialId)

  const formatDetailsToComponent = (
    credential: SdkModels.Credential | undefined
  ): Details[] => {
    if (!credential) return []

    const detailsToComponent: Details[] = [
      {
        label: 'Credential',
        items: [
          resourceDataToDetails.name(credential),
          resourceDataToDetails.provider_name_human_readable(credential),
          resourceDataToDetails.provider_type_human_readable(credential),
        ],
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(credential),
          resourceDataToDetails.created_at(credential),
          resourceDataToDetails.updated_at(credential),
          resourceDataToDetails.created_by_user(credential),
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
          <ViewDetails data={formatDetailsToComponent(credential)} />
        </TabTableWrapper>
      ),
    },
    // Pipelines were always visible in Credentials details page, but it seems never used, so we're
    // intentionally removing it until we have a real use case for Pipelines of a Credential.
    // {
    //   tabId: 'pipelines',
    //   label: 'Pipelines',
    //   component: (
    //     <TabTableWrapper>
    //       <PipelinesSummaryTable
    //         resourceType="credentials"
    //         projectId={String(projectId)}
    //         environmentId={String(environmentId)}
    //         resourceId={String(credentialId)}
    //       />
    //     </TabTableWrapper>
    //   ),
    // },
    {
      tabId: 'used-by',
      label: 'Used by',
      component: (
        <TabTableWrapper>
          <ChildrenSummaryTable
            resourceTypePlural="credentials"
            resourceId={String(credentialId)}
          />
        </TabTableWrapper>
      ),
    },
  ]

  // Use window.location.hash (not TanStack Router's location.hash) for tab navigation
  // See Learning 12: useLocation().hash shadows window.location
  const tabAnchor = window.location.hash.slice(1)
  const tabAnchorIndex = Math.max(
    tabsData.findIndex(({ tabId }) => tabId === tabAnchor),
    0
  )

  if (isLoading || !credential) return <Loading />

  return (
    <Tabs
      data={tabsData}
      currentTabIndex={tabAnchorIndex}
      onTabClick={({ index }) => {
        const tabData = tabsData.at(index)
        if (!isDefined(tabData)) return
        window.location.hash = `#${tabData.tabId}`
      }}
    />
  )
}

export { CredentialDetails }
