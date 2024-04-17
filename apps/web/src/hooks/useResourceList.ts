import type { SWRConfiguration } from 'swr'

import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import type { Params } from 'src/constants/routes'
import { useApplications } from 'src/services/hooks/applications'
import { useCloudProviders } from 'src/services/hooks/cloudProviders'
import { useConfigFiles } from 'src/services/hooks/configFiles'
import { useCronJobs } from 'src/services/hooks/cronJobs'
import { useDaemons } from 'src/services/hooks/daemon/daemonList'
import { useEnvironments } from 'src/services/hooks/environments'
import { useNetworks } from 'src/services/hooks/network/networkList'
import { useNetworkRules } from 'src/services/hooks/networkRules'
import { usePipelinesByResource as usePipelines } from 'src/services/hooks/pipelinesByResource'
import { useUserTeamInvitations } from 'src/services/hooks/profileTeamInvitationList'
import { useProjects } from 'src/services/hooks/projects'
import { useRoles } from 'src/services/hooks/roles'
import { useServers } from 'src/services/hooks/servers'
import { useServices } from 'src/services/hooks/services'
import { useSourceProviders } from 'src/services/hooks/sourceProviders'
import { useSshKeys } from 'src/services/hooks/sshKeys'
import { useSslCertificates } from 'src/services/hooks/sslCertificate'
import { useSubnets } from 'src/services/hooks/subnet'
import { useTeamInvitations } from 'src/services/hooks/team/teamInvitationList'
import { useTeams } from 'src/services/hooks/teamList'
import { useTeamMembers } from 'src/services/hooks/teamMember/teamMemberList'
import { useTeamMemberships } from 'src/services/hooks/teamMembershipList'
import { useVariables } from 'src/services/hooks/variables'
import { useVirtualHosts } from 'src/services/hooks/virtualHost'

type UseResourceListResourceType =
  | ResourceTypePlural
  | Exclude<
      DevopnessResourceTypePlural,
      'steps' | 'actions' | 'targets' | 'linked-resources'
    >

type ResourceHook<SdkModel = unknown[]> = {
  data: SdkModel
  pageCount: number
  isLoading: boolean
  isError: boolean
  isValidating: boolean
}

type UseResourceListProps = {
  parentResourceType?: Parameters<typeof usePipelines>[0]['resourceType']
  parentResourceId?: number
  resourceType:
    | UseResourceListResourceType
    | Omit<string, UseResourceListResourceType>
  page: number | null
  options?: SWRConfiguration<ResourceHook>
} & {
  [param in Extract<
    Params,
    'projectId' | 'environmentId' | 'teamId' | 'networkId'
  >]?: number
}

type UseResourceListData = ReturnType<
  typeof useResourceList
>[UseResourceListResourceType]['data']

type UseResourceListOptions = SWRConfiguration<
  ReturnType<typeof useResourceList>[UseResourceListResourceType]
>

const useResourceList = ({
  parentResourceType,
  parentResourceId,
  resourceType,
  projectId,
  environmentId,
  teamId,
  networkId,
  page,
  options,
}: UseResourceListProps) => {
  const currentPage = page ?? undefined
  const checkResource = <Success extends any>(
    resourceName: UseResourceListProps['resourceType'],
    expectedResource: UseResourceListResourceType,
    successReturn?: Success
  ) => (resourceName === expectedResource ? successReturn : undefined)

  const projectsHook = useProjects({
    shouldFetch: !!checkResource(resourceType, 'projects', true),
    page: currentPage,
    options: options as NonNullable<
      Parameters<typeof useProjects>[0]
    >['options'],
  })
  const cloudProvidersHook = useCloudProviders({
    shouldFetch: !!checkResource(resourceType, 'cloud-providers', true),
    page: currentPage,
    options: options as NonNullable<
      Parameters<typeof useCloudProviders>[0]
    >['options'],
  })
  const sourceProvidersHook = useSourceProviders({
    shouldFetch: !!checkResource(resourceType, 'source-providers', true),
    page: currentPage,
    options: options as NonNullable<
      Parameters<typeof useSourceProviders>[0]
    >['options'],
  })
  const applicationsHook = useApplications({
    environmentId: checkResource(resourceType, 'applications', environmentId),
    page: currentPage,
    options: options as Parameters<typeof useApplications>[0]['options'],
  })
  const cronjobsHook = useCronJobs({
    environmentId: checkResource(resourceType, 'cronjobs', environmentId),
    page: currentPage,
    options: options as Parameters<typeof useCronJobs>[0]['options'],
  })
  const daemonsHook = useDaemons({
    environmentId: checkResource(resourceType, 'daemons', environmentId),
    page: currentPage,
    options: options as Parameters<typeof useDaemons>[0]['options'],
  })
  const environmentsHook = useEnvironments({
    projectId: checkResource(resourceType, 'environments', projectId),
    page: currentPage,
    options: options as Parameters<typeof useEnvironments>[0]['options'],
  })
  const networkRulesHook = useNetworkRules({
    environmentId: checkResource(resourceType, 'network-rules', environmentId),
    page: currentPage,
    options: options as Parameters<typeof useNetworkRules>[0]['options'],
  })
  const rolesHook = useRoles({
    projectId: checkResource(resourceType, 'roles', projectId),
    page: currentPage,
    options: options as Parameters<typeof useRoles>[0]['options'],
  })
  const serversHook = useServers({
    environmentId: checkResource(resourceType, 'servers', environmentId),
    page: currentPage,
    options: options as Parameters<typeof useServers>[0]['options'],
  })
  const servicesHook = useServices({
    environmentId: checkResource(resourceType, 'services', environmentId),
    page: currentPage,
    options: options as Parameters<typeof useServices>[0]['options'],
  })
  const sshKeysHook = useSshKeys({
    environmentId: checkResource(resourceType, 'ssh-keys', environmentId),
    page: currentPage,
    options: options as Parameters<typeof useSshKeys>[0]['options'],
  })
  const teamsHook = useTeams({
    projectId: checkResource(resourceType, 'teams', projectId),
    page: currentPage,
    options: options as Parameters<typeof useTeams>[0]['options'],
  })
  const teamInvitationsHook = useTeamInvitations({
    teamId: checkResource(resourceType, 'invitations', teamId),
    page: currentPage,
    options: options as Parameters<typeof useTeamInvitations>[0]['options'],
  })
  const teamMembersHook = useTeamMembers({
    teamId: checkResource(resourceType, 'members', teamId),
    page: currentPage,
    options: options as Parameters<typeof useTeamMembers>[0]['options'],
  })
  const teamMembershipsHook = useTeamMemberships({
    environmentId: checkResource(
      resourceType,
      'team-memberships',
      environmentId
    ),
    page: currentPage,
    options: options as NonNullable<
      Parameters<typeof useTeamMemberships>[0]
    >['options'],
  })
  const userTeamInvitationsHook = useUserTeamInvitations({
    shouldFetch: !!checkResource(resourceType, 'user-team-invitations', true),
    page: currentPage,
    options: options as NonNullable<
      Parameters<typeof useUserTeamInvitations>[0]
    >['options'],
  })
  const networksHook = useNetworks({
    environmentId: checkResource(resourceType, 'networks', environmentId),
    page: currentPage,
    options: options as Parameters<typeof useNetworks>[0]['options'],
  })
  const subnetsHook = useSubnets({
    networkId: checkResource(resourceType, 'subnets', networkId),
    page: currentPage,
    options: options as Parameters<typeof useSubnets>[0]['options'],
  })
  const pipelinesHook = usePipelines({
    resourceType: parentResourceType ?? '',
    resourceId: checkResource(resourceType, 'pipelines', parentResourceId),
    page: currentPage,
    options: options as Parameters<typeof usePipelines>[0]['options'],
  })
  const variablesHook = useVariables({
    resourceType: parentResourceType ?? '',
    resourceId: checkResource(resourceType, 'variables', parentResourceId),
    page: currentPage,
    options: options as NonNullable<
      Parameters<typeof useVariables>[0]
    >['options'],
  })
  const filesHook = useConfigFiles({
    resourceType: parentResourceType ?? '',
    resourceId: checkResource(resourceType, 'variables', parentResourceId),
    page: currentPage,
    options: options as NonNullable<
      Parameters<typeof useConfigFiles>[0]
    >['options'],
  })
  const virtualHostsHook = useVirtualHosts({
    environmentId: checkResource(resourceType, 'virtual-hosts', environmentId),
    page: currentPage,
    options: options as Parameters<typeof useVirtualHosts>[0]['options'],
  })
  const sslCertificatesHook = useSslCertificates({
    environmentId: checkResource(
      resourceType,
      'ssl-certificates',
      environmentId
    ),
    page: currentPage,
    options: options as Parameters<typeof useSslCertificates>[0]['options'],
  })

  return {
    projects: projectsHook,
    'user-team-invitations': userTeamInvitationsHook,
    invitations: teamInvitationsHook,
    'cloud-providers': cloudProvidersHook,
    'source-providers': sourceProvidersHook,
    applications: applicationsHook,
    cronjobs: cronjobsHook,
    daemons: daemonsHook,
    environments: environmentsHook,
    members: teamMembersHook,
    'network-rules': networkRulesHook,
    roles: rolesHook,
    servers: serversHook,
    services: servicesHook,
    'ssh-keys': sshKeysHook,
    teams: teamsHook,
    'team-memberships': teamMembershipsHook,
    networks: networksHook,
    subnets: subnetsHook,
    pipelines: pipelinesHook,
    variables: variablesHook,
    files: filesHook,
    'virtual-hosts': virtualHostsHook,
    'ssl-certificates': sslCertificatesHook,
  } satisfies {
    [key in UseResourceListResourceType]: ResourceHook
  }
}

export type {
  UseResourceListProps,
  UseResourceListData,
  UseResourceListOptions,
}
export { useResourceList }
