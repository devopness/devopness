import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import { TabTableWrapper } from '@components/Resources/Details/styled'
import type { SdkModels } from '@devopness/sdk-js'
import {
  Alert,
  Button,
  ViewDetailsLoading as Loading,
  Tabs,
  ViewDetails,
} from '@devopness/ui-react'
import type { DetailsDataProps } from '@devopness/ui-react'
import { useLocation } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { ChildrenSummaryTable } from 'src/components/ResourceSummary/Credentials/ChildrenSummaryTable'
import { EnvironmentsSummaryTable } from 'src/components/ResourceSummary/Credentials/EnvironmentsSummaryTable'
import { useTabAnchor } from 'src/hooks/useTabAnchor'
import { useCredential } from 'src/services/hooks/credentials'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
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
  const { search } = useLocation()

  const { data: credential, isLoading } = useCredential(credentialId)

  const {
    data: linkedEnvironments,
    isLoading: isLoadingLinkedEnvironments,
    isError: isLinkedEnvironmentsError,
  } = useResourceLinksByLinkType({
    resourceId: credentialId,
    resourceType: 'credentials',
    linkedResourceType: 'environment',
    linkType: 'child',
    page: 1,
  })

  const returnTo =
    search && typeof search === 'object' && 'returnTo' in search
      ? String(search.returnTo)
      : undefined

  const noLinkedEnvironmentsBanner = () => {
    if (isLoadingLinkedEnvironments || isLinkedEnvironmentsError) return null
    if (linkedEnvironments.length > 0) return null

    let linkEnvironmentUrl = `/@${organizationId}/credentials/${credentialId}/environments/link`

    if (returnTo) {
      const encodedReturnTo = encodeURIComponent(returnTo)
      linkEnvironmentUrl += `?returnTo=${encodedReturnTo}`
    }

    const isSourceProvider = credential?.provider_type === 'source_provider'
    const resourceExamples = isSourceProvider
      ? 'applications'
      : 'servers and networks'

    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr minmax(290px, 50%) 1fr',
          gridColumnGap: '2em',
        }}
      >
        <div style={{ gridColumn: '2' }}>
          <Alert
            type="warning"
            noPadding
            canClose={false}
            alertDescription={
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}
              >
                <span>
                  This credential is not linked to an environment. Please link
                  it to at least one environment to use it in {resourceExamples}
                  .
                </span>
                <div>
                  <NavigationLink
                    to={linkEnvironmentUrl}
                    hideUnderline
                    hideUnderlineOnHover
                  >
                    <Button>Link Environment</Button>
                  </NavigationLink>
                </div>
              </div>
            }
          />
        </div>
      </div>
    )
  }

  const formatDetailsToComponent = (
    credential: SdkModels.Credential | undefined
  ): DetailsDataProps[] => {
    if (!credential) return []

    const detailsToComponent: DetailsDataProps[] = [
      {
        label: 'Credential',
        items: [
          resourceDataToDetails.name(credential),
          resourceDataToDetails.provider_name_human_readable(credential),
          resourceDataToDetails.provider_type_human_readable(credential),
          resourceDataToDetails.connection_type(credential),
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
          {noLinkedEnvironmentsBanner()}
          <ViewDetails
            navigationComponent={NavigationLink}
            data={formatDetailsToComponent(credential)}
          />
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
