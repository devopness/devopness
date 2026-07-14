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
import { useSslCertificate } from 'src/services/hooks/sslCertificates/sslCertificate'
import { isDefined } from 'src/utils/type-guards'

function SslCertificateDetails() {
  const { tabAnchor, setTabAnchor } = useTabAnchor('details')
  const { projectId, environmentId, sslCertificateId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/ssl-certificates/$sslCertificateId/',
  })
  const { data: sslCertificate, isLoading } =
    useSslCertificate(sslCertificateId)
  const { data: staticResourceData } = useStaticResourceType('ssl-certificates')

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
    sslCertificate:
      | (SdkModels.SslCertificate & { issuer_human_readable: string })
      | undefined
  ): DetailsDataProps[] => {
    if (!sslCertificate) return []

    const detailsToComponent: DetailsDataProps[] = [
      {
        label: 'SSL Certificate',
        items: [
          resourceDataToDetails.name(sslCertificate),
          resourceDataToDetails.issuer_human_readable(sslCertificate),
          resourceDataToDetails.status(sslCertificate),
        ],
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(sslCertificate),
          resourceDataToDetails.created_at(sslCertificate),
          resourceDataToDetails.updated_at(sslCertificate),
          resourceDataToDetails.created_by_user(sslCertificate),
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
            data={formatDetailsToComponent(sslCertificate)}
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
            parentResourceType="ssl-certificates"
            parentResourceId={String(sslCertificateId)}
            resourceType="server"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'virtual-hosts',
      label: 'Virtual Hosts',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="child"
            parentResourceType="ssl-certificates"
            parentResourceId={String(sslCertificateId)}
            resourceType="virtual-host"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'cron-jobs',
      label: 'Cron Jobs',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="ssl-certificates"
            parentResourceId={String(sslCertificateId)}
            resourceType="cronjob"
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

  if (isLoading || !sslCertificate) return <Loading />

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

export { SslCertificateDetails }
