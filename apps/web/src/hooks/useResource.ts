import type { SdkExceptions } from '@devopness/sdk-js'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import type devopnessApi from 'src/services/devopness/api'
import useApplication from 'src/services/hooks/application'
import { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import { useCredential } from 'src/services/hooks/credentials'
import useCronJob from 'src/services/hooks/cronJob'
import useDaemon from 'src/services/hooks/daemon'
import useEnvironment from 'src/services/hooks/environment'
import { useNetwork } from 'src/services/hooks/network/network'
import { useNetworkRule } from 'src/services/hooks/networkRule'
import { useOrganization } from 'src/services/hooks/organizations/organization'
import usePipeline from 'src/services/hooks/pipeline'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import useProject from 'src/services/hooks/project'
import { useProjectAPIToken } from 'src/services/hooks/projectsAPITokens'
import useRole from 'src/services/hooks/role'
import useServer from 'src/services/hooks/server'
import useService from 'src/services/hooks/service'
import useSshKey from 'src/services/hooks/sshKey'
import { useSslCertificate } from 'src/services/hooks/sslCertificate/sslCertificate'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import { useTeam } from 'src/services/hooks/team'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'
import { useTeamInvitation } from 'src/services/hooks/teams'
import { useTeamMemberships } from 'src/services/hooks/teams/teamMembershipList'
import { useUserToken } from 'src/services/hooks/user'
import { useVariable } from 'src/services/hooks/variables'
import { useVirtualHost } from 'src/services/hooks/virtualHost'

type UseResourceResourceType =
  | ResourceTypePlural
  | Exclude<
      DevopnessResourceTypePlural,
      'linked-resources' | 'actions' | 'targets' | 'children'
    >
type UseResourceProps = {
  resourceTypePlural?:
    | UseResourceResourceType
    | Omit<string, UseResourceResourceType>
  resourceId?: string | number
  teamId?: number
  pipelineId?: number
}

type ResourceIdType<T extends UseResourceResourceType> = T extends
  | 'invitations'
  | 'personal-access-tokens'
  | 'api-tokens'
  ? string
  : number

type ResourceHooks<SdkModel> = {
  [key in UseResourceResourceType]: { data: SdkModel }
}
type UseResourceData<T = ReturnType<typeof useResource>> =
  T extends ResourceHooks<infer DataType> ? DataType : never

type ResourceHook<SdkModel = unknown> = {
  data: SdkModel
  error: SdkExceptions.ErrorResponseData | undefined
  isError: boolean
  isLoading: boolean
  isSubmitting: boolean
  isValidating: boolean
  remove: (...args: any[]) => void | Promise<void>
}

const useResource = ({
  resourceTypePlural,
  resourceId,
  teamId,
  pipelineId,
}: UseResourceProps) => {
  const checkResourceId = <T extends UseResourceResourceType>(
    resourceName: UseResourceProps['resourceTypePlural'],
    expectedResource: T,
    resourceId?: string | number
  ): ResourceIdType<T> | undefined => {
    if (resourceName === expectedResource) {
      return resourceId as ResourceIdType<T>
    }
    return undefined
  }

  const organizationsHook = useOrganization({
    organizationId: checkResourceId(
      resourceTypePlural,
      'organizations',
      resourceId
    ),
  })
  const applicationHook = useApplication(
    checkResourceId(resourceTypePlural, 'applications', resourceId)
  )
  const cronjobHook = useCronJob(
    checkResourceId(resourceTypePlural, 'cronjobs', resourceId)
  )
  const daemonsHook = useDaemon(
    checkResourceId(resourceTypePlural, 'daemons', resourceId)
  )
  const projectsHook = useProject(
    checkResourceId(resourceTypePlural, 'projects', resourceId)
  )
  const environmentsHook = useEnvironment(
    checkResourceId(resourceTypePlural, 'environments', resourceId)
  )
  const filesHook = useConfigFile({
    variableId: checkResourceId(resourceTypePlural, 'files', resourceId),
  })
  const teamInvitationHook = useTeamInvitation({
    teamId,
    teamInvitationId: checkResourceId(
      resourceTypePlural,
      'invitations',
      resourceId
    ),
  })
  const membersHook = useTeamMember(
    teamId,
    checkResourceId(resourceTypePlural, 'members', resourceId)
  )
  const networkRulesHook = useNetworkRule(
    checkResourceId(resourceTypePlural, 'network-rules', resourceId)
  )
  const pipelinesHook = usePipeline(
    checkResourceId(resourceTypePlural, 'pipelines', resourceId)
  )
  const pipelineStepsHook = usePipelineStep({
    pipelineId,
    stepId: checkResourceId(resourceTypePlural, 'steps', resourceId),
  })
  const rolesHook = useRole(
    checkResourceId(resourceTypePlural, 'roles', resourceId)
  )
  const serversHook = useServer(
    checkResourceId(resourceTypePlural, 'servers', resourceId)
  )
  const servicesHook = useService(
    checkResourceId(resourceTypePlural, 'services', resourceId)
  )
  const sshKeysHook = useSshKey(
    checkResourceId(resourceTypePlural, 'ssh-keys', resourceId)
  )
  const sslCertificatesHook = useSslCertificate(
    checkResourceId(resourceTypePlural, 'ssl-certificates', resourceId)
  )
  const teamsHook = useTeam(
    checkResourceId(resourceTypePlural, 'teams', resourceId)
  )
  const variablesHook = useVariable({
    variableId: checkResourceId(resourceTypePlural, 'variables', resourceId),
  })
  const teamMembershipsHook = useTeamMemberships({
    teamId: checkResourceId(resourceTypePlural, 'team-memberships', resourceId),
  })
  const networksHook = useNetwork(
    checkResourceId(resourceTypePlural, 'networks', resourceId)
  )
  const subnetsHook = useSubnet(
    checkResourceId(resourceTypePlural, 'subnets', resourceId)
  )
  const virtualHostsHook = useVirtualHost(
    checkResourceId(resourceTypePlural, 'virtual-hosts', resourceId)
  )
  const credentialsHook = useCredential(
    checkResourceId(resourceTypePlural, 'credentials', resourceId)
  )
  const projectApiTokenHook = useProjectAPIToken(
    undefined,
    checkResourceId(resourceTypePlural, 'api-tokens', resourceId)
  )
  /**
   * PAT single-token hook is intentionally paired with `useUserToken`:
   * - collection reads live in `useUserTokens`
   * - single-token detail + destructive mutation (`remove`) stay here
   */
  const personalApiTokenHook = useUserToken(
    checkResourceId(resourceTypePlural, 'personal-access-tokens', resourceId)
  )

  return {
    organizations: {
      ...organizationsHook,
      /**
       * Organizations are not removable
       *
       * Added here for type consistency
       */
      remove: () => {},
    },
    applications: applicationHook,
    cronjobs: cronjobHook,
    daemons: daemonsHook,
    projects: {
      ...projectsHook,
      /**
       * Projects are not removable
       *
       * Added here for type consistency
       */
      remove: () => {},
    },
    environments: {
      ...environmentsHook,
      /**
       * Environments are not removable
       *
       * Added here for type consistency
       */
      remove: () => {},
    },
    files: filesHook,
    invitations: teamInvitationHook,
    members: membersHook,
    'network-rules': networkRulesHook,
    pipelines: pipelinesHook,
    steps: pipelineStepsHook,
    roles: rolesHook,
    servers: serversHook,
    services: servicesHook,
    'ssh-keys': sshKeysHook,
    'ssl-certificates': sslCertificatesHook,
    teams: teamsHook,
    /**
     * User team invitations (Profile > Team Invitations)
     *
     * Currently only used in the resource list page
     *
     * Added here for type consistency
     *
     * @see {useResourceList}
     */
    'user-team-invitations': {
      data: undefined as
        | Awaited<
            ReturnType<
              typeof devopnessApi.users.teamInvitations.listUserTeamInvitations
            >
          >['data'][number]
        | undefined,
      error: undefined,
      isError: false,
      isLoading: false,
      isSubmitting: false,
      isValidating: false,
      remove: () => {},
    },
    variables: variablesHook,
    'team-memberships': {
      ...teamMembershipsHook,
      remove: () => {},
    },
    networks: networksHook,
    subnets: subnetsHook,
    'virtual-hosts': virtualHostsHook,
    credentials: credentialsHook,
    'api-tokens': projectApiTokenHook,
    'personal-access-tokens': personalApiTokenHook,
  } satisfies { [key in UseResourceResourceType]: ResourceHook }
}

export type { UseResourceProps, UseResourceData }
export { useResource }
