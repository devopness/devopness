import { useMemo } from 'react'
import { LinkedResourceTable } from '@components/Resources/Details'
import {
  applicationDeploymentSection,
  resourceDataToDetails,
} from '@components/Resources/Details/helpers'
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
import { FilesSummaryTable } from 'src/components/ResourceSummary/ConfigurationFiles'
import { PipelinesSummaryTable } from 'src/components/ResourceSummary/Pipelines'
import { VariablesSummaryTable } from 'src/components/ResourceSummary/Variables'
import { useTabAnchor } from 'src/hooks/useTabAnchor'
import useApplication from 'src/services/hooks/application'
import { isDefined } from 'src/utils/type-guards'

function ApplicationDetails() {
  const { tabAnchor, setTabAnchor } = useTabAnchor('details')
  const { projectId, environmentId, applicationId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/applications/$applicationId/',
  })
  const { data: application, isLoading } = useApplication(applicationId)
  const { data: staticResourceData } = useStaticResourceType('applications')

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
    application: SdkModels.Application | undefined
  ): DetailsDataProps[] => {
    if (!application) return []

    const detailsToComponent: DetailsDataProps[] = [
      {
        label: 'Application',
        items: [
          resourceDataToDetails.name(application),
          resourceDataToDetails.stack(application),
          resourceDataToDetails.repository(application),
          resourceDataToDetails.current_version(application),
          resourceDataToDetails.credential(application),
          resourceDataToDetails.virtual_hosts(application),
          resourceDataToDetails.daemons(application),
        ],
      },
      {
        label: 'Deployment',
        items: applicationDeploymentSection.map((field) =>
          resourceDataToDetails[field](application)
        ),
      },
      {
        label: '',
        items: [
          resourceDataToDetails.last_action_status(application),
          resourceDataToDetails.created_at(application),
          resourceDataToDetails.updated_at(application),
          resourceDataToDetails.created_by_user(application),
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
            data={formatDetailsToComponent(application)}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'pipelines',
      label: 'Pipelines',
      component: (
        <TabTableWrapper>
          <PipelinesSummaryTable
            resourceType="applications"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(applicationId)}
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
            parentResourceType="applications"
            parentResourceId={String(applicationId)}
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
            linkType="parent"
            parentResourceType="applications"
            parentResourceId={String(applicationId)}
            resourceType="virtual-host"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'daemons',
      label: 'Daemons',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="applications"
            parentResourceId={String(applicationId)}
            resourceType="daemon"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'services',
      label: 'Services',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="child"
            parentResourceType="applications"
            parentResourceId={String(applicationId)}
            resourceType="service"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'cronjobs',
      label: 'Cron Jobs',
      component: (
        <TabTableWrapper>
          <LinkedResourceTable
            linkType="parent"
            parentResourceType="applications"
            parentResourceId={String(applicationId)}
            resourceType="cronjob"
            showManageButton={true}
            supportedOperations={resourceSupportedOperations}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'variables',
      label: 'Variables',
      component: (
        <TabTableWrapper>
          <VariablesSummaryTable
            resourceType="applications"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(applicationId)}
          />
        </TabTableWrapper>
      ),
    },
    {
      tabId: 'files',
      label: 'Configuration Files',
      component: (
        <TabTableWrapper>
          <FilesSummaryTable
            resourceType="applications"
            projectId={String(projectId)}
            environmentId={String(environmentId)}
            resourceId={String(applicationId)}
          />
        </TabTableWrapper>
      ),
    },
  ]

  const tabAnchorIndex = Math.max(
    tabsData.findIndex(({ tabId }) => tabId === tabAnchor),
    0
  )

  if (isLoading || !application) return <Loading />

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

export { ApplicationDetails }
