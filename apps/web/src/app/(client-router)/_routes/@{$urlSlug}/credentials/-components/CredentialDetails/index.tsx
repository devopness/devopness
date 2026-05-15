import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import type { SdkModels } from '@devopness/sdk-js'
import { Tabs } from '@devopness/ui-react'
import { ChildrenSummaryTable } from 'src/components/ResourceSummary/Credentials/ChildrenSummaryTable'
import { EnvironmentsSummaryTable } from 'src/components/ResourceSummary/Credentials/EnvironmentsSummaryTable'
import type { Details } from 'src/components/ViewDetails'
import { ViewDetails } from 'src/components/ViewDetails'
import Loading from 'src/components/ViewDetails/Loading'
import { useTabAnchor } from 'src/hooks/useTabAnchor'
import { useCredential } from 'src/services/hooks/credentials'
import { isDefined } from 'src/utils/type-guards'

type CredentialDetailsProps = {
  organizationId: number | string
  credentialId: number
}

function CredentialDetails({
  organizationId,
  credentialId,
}: CredentialDetailsProps) {
  const { tabAnchor, setTabAnchor } = useTabAnchor('details')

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
    {
      tabId: 'environments',
      label: 'Environments',
      component: (
        <TabTableWrapper>
          <EnvironmentsSummaryTable
            credentialId={credentialId}
            organizationId={String(organizationId)}
          />
        </TabTableWrapper>
      ),
    },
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
        setTabAnchor(tabData.tabId)
      }}
    />
  )
}

export { CredentialDetails }
