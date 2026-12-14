import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import type { Params } from 'src/constants/routes'
import { useApplications } from 'src/services/hooks/applications'
import { useConfigFiles } from 'src/services/hooks/configFiles'
import { useCredentials } from 'src/services/hooks/credentials'
import { useCronJobs } from 'src/services/hooks/cronJobs'
import { useDaemons } from 'src/services/hooks/daemons'
import { useEnvironments } from 'src/services/hooks/environments'
import { useNetworkRules } from 'src/services/hooks/networkRules'
import { useNetworks } from 'src/services/hooks/networks'
import { useOrganizations } from 'src/services/hooks/organizations'
import { usePipelinesByResource as usePipelines } from 'src/services/hooks/pipelines'
import { useProjects } from 'src/services/hooks/projects'
import { useProjectAPITokens } from 'src/services/hooks/projectsAPITokens'
import { useRoles } from 'src/services/hooks/roles'
import { useServers } from 'src/services/hooks/servers'
import { useServices } from 'src/services/hooks/services'
import { useSshKeys } from 'src/services/hooks/sshKeys'
import { useSslCertificates } from 'src/services/hooks/sslCertificates'
import { useSubnets } from 'src/services/hooks/subnets'
import {
  useEnvironmentTeamMemberships,
  useTeamInvitations,
  useTeamMembers,
  useTeamMemberships,
  useTeams,
} from 'src/services/hooks/teams'
import { useUserOAuthClients, useUserTokens } from 'src/services/hooks/user'
import { useUserTeamInvitations } from 'src/services/hooks/userTeamInvitations'
import { useVariables } from 'src/services/hooks/variables'
import { useVirtualHosts } from 'src/services/hooks/virtualHosts'
import type { SWRConfiguration } from 'swr'

type UseResourceListResourceType =
  | ResourceTypePlural
  | Exclude<
      DevopnessResourceTypePlural,
      'steps' | 'actions' | 'targets' | 'linked-resources' | 'children'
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
    | UseResourceListResourceType[]
    | Omit<string, UseResourceListResourceType>
  page: number | null
  perPage?: number
  options?: SWRConfiguration<ResourceHook>
  /** Control if the resource list should show archived or active resources, by default shows active resources */
  isArchived?: boolean
  ownerSlug?: string
} & {
  [
    param in Extract<
      Params,
      'projectId' | 'environmentId' | 'teamId' | 'networkId'
    >
  ]?: number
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
  perPage,
  options,
  isArchived,
  ownerSlug,
}: UseResourceListProps) => {
  const currentPage = page ?? undefined
  const checkResource = <Success>(
    resourceName: UseResourceListProps['resourceType'],
    expectedResource: UseResourceListResourceType,
    successReturn?: Success
  ) => {
    const resourceNames = Array.isArray(resourceName)
      ? resourceName
      : [resourceName]
    return resourceNames.includes(expectedResource) ? successReturn : undefined
  }
  const organizationsHook = useOrganizations({
    shouldFetch: checkResource(resourceType, 'organizations', true) ?? false,
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useOrganizations>[0]['options'],
  })
  const projectsHook = useProjects({
    ownerSlug,
    shouldFetch: checkResource(resourceType, 'projects', true),
    page: currentPage,
    perPage: perPage,
    options: options as NonNullable<
      Parameters<typeof useProjects>[0]
    >['options'],
  })
  const applicationsHook = useApplications({
    environmentId: checkResource(resourceType, 'applications', environmentId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useApplications>[0]['options'],
  })
  const cronjobsHook = useCronJobs({
    environmentId: checkResource(resourceType, 'cronjobs', environmentId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useCronJobs>[0]['options'],
  })
  const daemonsHook = useDaemons({
    environmentId: checkResource(resourceType, 'daemons', environmentId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useDaemons>[0]['options'],
  })
  const environmentsHook = useEnvironments({
    projectId: checkResource(resourceType, 'environments', projectId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useEnvironments>[0]['options'],
    getArchivedEnvironments: isArchived,
  })
  const networkRulesHook = useNetworkRules({
    environmentId: checkResource(resourceType, 'network-rules', environmentId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useNetworkRules>[0]['options'],
  })
  const rolesHook = useRoles({
    urlSlug: checkResource(resourceType, 'roles', ownerSlug),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useRoles>[0]['options'],
  })
  const serversHook = useServers({
    environmentId: checkResource(resourceType, 'servers', environmentId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useServers>[0]['options'],
  })
  const servicesHook = useServices({
    environmentId: checkResource(resourceType, 'services', environmentId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useServices>[0]['options'],
  })
  const sshKeysHook = useSshKeys({
    environmentId: checkResource(resourceType, 'ssh-keys', environmentId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useSshKeys>[0]['options'],
  })
  const teamsHook = useTeams({
    urlSlug: checkResource(resourceType, 'teams', ownerSlug),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useTeams>[0]['options'],
  })
  const teamInvitationsHook = useTeamInvitations({
    teamId: checkResource(resourceType, 'invitations', teamId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useTeamInvitations>[0]['options'],
  })
  const teamMembersHook = useTeamMembers({
    teamId: checkResource(resourceType, 'members', teamId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useTeamMembers>[0]['options'],
  })
  const environmentTeamMembershipsHook = useEnvironmentTeamMemberships({
    environmentId: checkResource(
      resourceType,
      'team-memberships',
      environmentId
    ),
    page: currentPage,
    perPage: perPage,
    options: options as NonNullable<
      Parameters<typeof useTeamMemberships>[0]
    >['options'],
  })
  const userTeamInvitationsHook = useUserTeamInvitations({
    shouldFetch: !!checkResource(resourceType, 'user-team-invitations', true),
    page: currentPage,
    perPage: perPage,
    options: options as NonNullable<
      Parameters<typeof useUserTeamInvitations>[0]
    >['options'],
  })
  const networksHook = useNetworks({
    environmentId: checkResource(resourceType, 'networks', environmentId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useNetworks>[0]['options'],
  })
  const subnetsHook = useSubnets({
    environmentId: checkResource(resourceType, 'subnets', environmentId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useSubnets>[0]['options'],
  })
  const pipelinesHook = usePipelines({
    resourceType: parentResourceType ?? '',
    resourceId: checkResource(resourceType, 'pipelines', parentResourceId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof usePipelines>[0]['options'],
  })
  const variablesHook = useVariables({
    resourceType: parentResourceType ?? '',
    resourceId: checkResource(resourceType, 'variables', parentResourceId),
    page: currentPage,
    perPage: perPage,
    options: options as NonNullable<
      Parameters<typeof useVariables>[0]
    >['options'],
  })
  const filesHook = useConfigFiles({
    resourceType: parentResourceType ?? '',
    resourceId: checkResource(resourceType, 'variables', parentResourceId),
    page: currentPage,
    perPage: perPage,
    options: options as NonNullable<
      Parameters<typeof useConfigFiles>[0]
    >['options'],
  })
  const virtualHostsHook = useVirtualHosts({
    environmentId: checkResource(resourceType, 'virtual-hosts', environmentId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useVirtualHosts>[0]['options'],
  })
  const sslCertificatesHook = useSslCertificates({
    environmentId: checkResource(
      resourceType,
      'ssl-certificates',
      environmentId
    ),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useSslCertificates>[0]['options'],
  })
  const credentialsHook = useCredentials({
    organizationId: checkResource(resourceType, 'credentials', ownerSlug),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useCredentials>[0]['options'],
  })
  const projectApiTokensHook = useProjectAPITokens({
    projectId: checkResource(resourceType, 'api-tokens', projectId),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useProjectAPITokens>[0]['options'],
  })
  const personalApiTokensHook = useUserTokens({
    shouldFetch: !!checkResource(resourceType, 'personal-access-tokens', true),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useUserTokens>[0]['options'],
  })
  const connectedAppsHook = useUserOAuthClients({
    shouldFetch: !!checkResource(resourceType, 'connected-apps', true),
    page: currentPage,
    perPage: perPage,
    options: options as Parameters<typeof useUserOAuthClients>[0]['options'],
  })

  return {
    organizations: organizationsHook,
    projects: projectsHook,
    'user-team-invitations': userTeamInvitationsHook,
    invitations: teamInvitationsHook,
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
    'team-memberships': environmentTeamMembershipsHook,
    networks: networksHook,
    subnets: subnetsHook,
    pipelines: pipelinesHook,
    variables: variablesHook,
    files: filesHook,
    'virtual-hosts': virtualHostsHook,
    'ssl-certificates': sslCertificatesHook,
    credentials: credentialsHook,
    'api-tokens': projectApiTokensHook,
    'personal-access-tokens': personalApiTokensHook,
    'connected-apps': connectedAppsHook,
  } satisfies {
    [key in UseResourceListResourceType]: ResourceHook
  }
}

export { useResourceList }
export type {
  UseResourceListData,
  UseResourceListOptions,
  UseResourceListProps,
}
