import { useEffect, useMemo } from 'react'
import { LinkedResourceTable } from '@components/Resources/Details'
import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import {
  Alert,
  getColor,
  iconLoader,
  Skeleton,
  ViewDetailsContent,
} from '@devopness/ui-react'
import type { DetailsDataProps } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useNavigate, useParams } from '@tanstack/react-router'
import NavigationLink from 'src/components/NavigationLink'
import { VariablesSummaryTable } from 'src/components/ResourceSummary/Variables'
import {
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { useTabAnchor } from 'src/hooks/useTabAnchor'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import useServer from 'src/services/hooks/server/server'
import { isDefined } from 'src/utils/typeGuards'

import {
  DetailCard,
  DetailFields,
  Overview,
  OverviewGrid,
  OverviewHeader,
  ResourceTab,
  ResourceTabs,
  ResourceViews,
  ResourceIcon,
  ResourcePanel,
  ServerStatus,
} from './styled'

const resourceSections = [
  { id: 'applications', label: 'Applications', type: 'application' },
  { id: 'virtual-hosts', label: 'Virtual Hosts', type: 'virtual-host' },
  {
    id: 'ssl-certificates',
    label: 'SSL Certificates',
    type: 'ssl-certificate',
  },
  { id: 'daemons', label: 'Daemons', type: 'daemon' },
  { id: 'services', label: 'Services', type: 'service' },
  { id: 'cron-jobs', label: 'Cron Jobs', type: 'cronjob' },
  { id: 'network-rules', label: 'Network Rules', type: 'network-rule' },
  { id: 'ssh-keys', label: 'SSH Keys', type: 'ssh-key' },
  { id: 'variables', label: 'Variables', type: 'variable' },
] as const

const overviewSections = [
  {
    label: 'Instance',
    fields: [
      resourceDataToDetails.name,
      resourceDataToDetails.provider_name_human_readable,
      resourceDataToDetails.server_instance_type,
      resourceDataToDetails.server_spec,
      resourceDataToDetails.server_storage_size,
      resourceDataToDetails.os_version_code,
    ],
  },
  {
    label: 'Networking and access',
    fields: [
      resourceDataToDetails.ip_address,
      resourceDataToDetails.ssh_port,
      resourceDataToDetails.server_region,
      resourceDataToDetails.subnet,
      resourceDataToDetails.credential,
    ],
  },
  {
    label: 'Activity',
    fields: [
      resourceDataToDetails.last_action_status,
      resourceDataToDetails.max_parallel_actions,
      resourceDataToDetails.created_at,
      resourceDataToDetails.updated_at,
      resourceDataToDetails.created_by_user,
    ],
  },
] satisfies {
  label: string
  fields: ((
    server: NonNullable<ReturnType<typeof useServer>['data']>
  ) => DetailsDataProps['items'][number])[]
}[]

function ServerDetails() {
  const { tabAnchor, setTabAnchor } = useTabAnchor('applications')
  const navigate = useNavigate()
  const sectionId = tabAnchor === 'cronjobs' ? 'cron-jobs' : tabAnchor
  const activeSection =
    resourceSections.find(({ id }) => id === sectionId) ?? resourceSections[0]
  const { projectId, environmentId, serverId } = useParams({
    from: '/projects/$projectId/environments/$environmentId/servers/$serverId/',
  })
  const { data: server, isLoading } = useServer(Number(serverId))
  const { data: staticResourceData } = useStaticResourceType('servers')

  const { data: parentSubnets } = useResourceLinksByLinkType({
    resourceType: 'servers',
    resourceId: Number(serverId),
    linkType: 'parent',
    page: 1,
  })

  const serverWithSubnet = useMemo(() => {
    if (!server) return undefined

    const subnetLink = parentSubnets?.find(
      (link) => link.resource_type === 'subnet'
    )

    if (subnetLink?.linked_resource_data) {
      return {
        ...server,
        subnet: subnetLink.linked_resource_data,
      }
    }

    return server
  }, [server, parentSubnets])

  const resourceSupportedOperations = useMemo(
    () =>
      staticResourceData?.supported_operations
        .map(({ operation }) => operation)
        .filter(isDefined) ?? [],
    [staticResourceData]
  )

  // Redirect self-hosted servers to connect page if not yet processed
  useEffect(() => {
    if (!isDefined(server)) return

    const isSelfHosted = server.provider_name === 'self-hosted'
    if (!isSelfHosted) return

    const serverFinishedProcess = [
      'running',
      'stopped',
      'restarting',
      'deleted',
      'completed',
      'failed',
    ].includes(server.status)
    if (serverFinishedProcess) return

    navigate({
      to: `/projects/${projectId}/environments/${environmentId}/servers/${serverId}/connect`,
    })
  }, [server, projectId, environmentId, serverId, navigate])

  if (!isLoading && !serverWithSubnet) {
    return (
      <Overview>
        <Alert
          type="error"
          alertDescription="Could not load server details."
        />
      </Overview>
    )
  }

  return (
    <Overview>
      <OverviewHeader id="details">
        <h1 className="translate">Server overview</h1>
        {serverWithSubnet ? (
          <ServerStatus $running={serverWithSubnet.status === 'running'}>
            <span className="translate">{serverWithSubnet.status}</span>
          </ServerStatus>
        ) : (
          <Skeleton
            width={68}
            height={23}
            borderRadius={20}
          />
        )}
      </OverviewHeader>

      <OverviewGrid aria-busy={isLoading}>
        {overviewSections.map(({ label, fields }) => (
          <DetailCard key={label}>
            <h2 className="translate">{label}</h2>
            <DetailFields>
              {fields.map((field, index) => {
                if (serverWithSubnet) {
                  const item = field(serverWithSubnet)

                  return (
                    <ViewDetailsContent
                      key={item.label}
                      navigationComponent={NavigationLink}
                      {...item}
                    />
                  )
                }

                return (
                  <Skeleton
                    key={index}
                    widthPercent={70}
                    height={18}
                    borderRadius={4}
                  />
                )
              })}
            </DetailFields>
          </DetailCard>
        ))}
      </OverviewGrid>

      <section aria-labelledby="server-resources-heading">
        <h2
          id="server-resources-heading"
          className="translate"
        >
          Server resources
        </h2>
        <ResourceViews>
          <ResourceTabs
            aria-labelledby="server-resources-heading"
            value={activeSection.id}
            onChange={(_, id) => setTabAnchor(id)}
            variant="scrollable"
            textColor="secondary"
            scrollButtons={false}
            visibleScrollbar
          >
            {resourceSections.map(({ id, label, type }) => (
              <ResourceTab
                key={id}
                id={`server-tab-${id}`}
                value={id}
                aria-controls={`server-panel-${id}`}
                label={<span className="translate">{label}</span>}
                iconPosition="start"
                disableRipple
                icon={
                  <ResourceIcon
                    $color={
                      type === 'variable'
                        ? 'purple.800'
                        : resourceTypeToColor[type]
                    }
                    aria-hidden="true"
                  >
                    {iconLoader(
                      resourceTypeToIcon[type] ?? 'codeBadge',
                      15,
                      getColor('white')
                    )}
                  </ResourceIcon>
                }
              />
            ))}
          </ResourceTabs>

          {resourceSections.map(({ id, type }) => (
            <ResourcePanel
              key={id}
              id={`server-panel-${id}`}
              role="tabpanel"
              aria-labelledby={`server-tab-${id}`}
              hidden={id !== activeSection.id}
              aria-busy={id === activeSection.id && isLoading}
              tabIndex={0}
            >
              {id === activeSection.id &&
                (isLoading ? (
                  <DetailFields>
                    <Skeleton
                      widthPercent={42}
                      height={24}
                      borderRadius={4}
                    />
                    <Skeleton
                      widthPercent={70}
                      height={24}
                      borderRadius={4}
                    />
                  </DetailFields>
                ) : type === 'variable' ? (
                  <VariablesSummaryTable
                    resourceType="servers"
                    projectId={String(projectId)}
                    environmentId={String(environmentId)}
                    resourceId={String(serverId)}
                    compact
                  />
                ) : (
                  <LinkedResourceTable
                    linkType="parent"
                    parentResourceType="servers"
                    parentResourceId={String(serverId)}
                    resourceType={type}
                    showManageButton
                    supportedOperations={resourceSupportedOperations}
                    compact
                  />
                ))}
            </ResourcePanel>
          ))}
        </ResourceViews>
      </section>
    </Overview>
  )
}

export { ServerDetails }
