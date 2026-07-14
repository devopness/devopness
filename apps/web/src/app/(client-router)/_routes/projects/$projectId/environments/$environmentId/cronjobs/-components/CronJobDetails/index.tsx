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
import useCronJob from 'src/services/hooks/cronJob'
import { isDefined } from 'src/utils/type-guards'

function CronJobDetails() {
  const { tabAnchor, setTabAnchor } = useTabAnchor('details')
  const { projectId, environmentId, cronJobId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/cronjobs/$cronJobId/',
  })
  const { data: cronJob, isLoading } = useCronJob(cronJobId)
  const { data: staticResourceData } = useStaticResourceType('cronjobs')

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
    cronJob: SdkModels.CronJob | undefined
  ): DetailsDataProps[] => {
    if (!cronJob) return []

    const detailsToComponent: DetailsDataProps[] = [
      {
        label: 'Cron Job',
        items: [
          resourceDataToDetails.name(cronJob),
          resourceDataToDetails.command(cronJob),
          resourceDataToDetails.pattern(cronJob),
          resourceDataToDetails.run_as_user(cronJob),
          resourceDataToDetails.is_auto_generated(cronJob),
        ],
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(cronJob),
          resourceDataToDetails.created_at(cronJob),
          resourceDataToDetails.updated_at(cronJob),
          resourceDataToDetails.created_by_user(cronJob),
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
            data={formatDetailsToComponent(cronJob)}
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
            parentResourceType="cronjobs"
            parentResourceId={String(cronJobId)}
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
            linkType="child"
            parentResourceType="cronjobs"
            parentResourceId={String(cronJobId)}
            resourceType="application"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'ssl-certificates',
      label: 'SSL Certificates',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="child"
            parentResourceType="cronjobs"
            parentResourceId={String(cronJobId)}
            resourceType="ssl-certificate"
            showManageButton={false}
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

  if (isLoading || !cronJob) return <Loading />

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

export { CronJobDetails }
