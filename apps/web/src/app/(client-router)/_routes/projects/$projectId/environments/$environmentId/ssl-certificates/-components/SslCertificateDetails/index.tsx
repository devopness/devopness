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
import { useSslCertificate } from 'src/services/hooks/sslCertificates/sslCertificate'
import { isDefined } from 'src/utils/type-guards'

function SslCertificateDetails() {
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
    sslCertificate: SdkModels.SslCertificate | undefined
  ): Details[] => {
    if (!sslCertificate) return []

    const detailsToComponent: Details[] = [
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
          <ViewDetails data={formatDetailsToComponent(sslCertificate)} />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'pipelines',
      label: 'Pipelines',
      component: (
        <TabTableWrapper>
          <PipelinesSummaryTable
            resourceType="ssl-certificates"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(sslCertificateId)}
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

  const tabAnchor = location.hash.slice(1)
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
        location.hash = `#${tabData.tabId}`
      }}
    />
  )
}

export { SslCertificateDetails }
