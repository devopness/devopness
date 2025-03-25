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
import usePipeline from 'src/services/hooks/pipeline'
import { usePipelineStep } from 'src/services/hooks/pipelineSteps'
import useProject from 'src/services/hooks/project'
import useRole from 'src/services/hooks/role'
import useServer from 'src/services/hooks/server'
import useService from 'src/services/hooks/service'
import useSshKey from 'src/services/hooks/sshKey'
import { useSslCertificate } from 'src/services/hooks/sslCertificate/sslCertificate'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import { useTeam } from 'src/services/hooks/team'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'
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
  resourceId?: number
  teamId?: number
  pipelineId?: number
}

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
  remove: Function
}

const useResource = ({
  resourceTypePlural: resourceType,
  resourceId,
  teamId,
  pipelineId,
}: UseResourceProps) => {
  const checkResourceId = (
    resourceName: UseResourceProps['resourceTypePlural'],
    expectedResource: UseResourceResourceType,
    resourceId?: number
  ) => (resourceName === expectedResource ? resourceId : undefined)

  const applicationHook = useApplication(
    checkResourceId(resourceType, 'applications', resourceId)
  )
  const cronjobHook = useCronJob(
    checkResourceId(resourceType, 'cronjobs', resourceId)
  )
  const daemonsHook = useDaemon(
    checkResourceId(resourceType, 'daemons', resourceId)
  )
  const projectsHook = useProject(
    checkResourceId(resourceType, 'projects', resourceId)
  )
  const environmentsHook = useEnvironment(
    checkResourceId(resourceType, 'environments', resourceId)
  )
  const filesHook = useConfigFile({
    variableId: checkResourceId(resourceType, 'files', resourceId),
  })
  const membersHook = useTeamMember(
    teamId,
    checkResourceId(resourceType, 'members', resourceId)
  )
  const networkRulesHook = useNetworkRule(
    checkResourceId(resourceType, 'network-rules', resourceId)
  )
  const pipelinesHook = usePipeline(
    checkResourceId(resourceType, 'pipelines', resourceId)
  )
  const pipelineStepsHook = usePipelineStep({
    pipelineId,
    stepId: checkResourceId(resourceType, 'steps', resourceId),
  })
  const rolesHook = useRole(checkResourceId(resourceType, 'roles', resourceId))
  const serversHook = useServer(
    checkResourceId(resourceType, 'servers', resourceId)
  )
  const servicesHook = useService(
    checkResourceId(resourceType, 'services', resourceId)
  )
  const sshKeysHook = useSshKey(
    checkResourceId(resourceType, 'ssh-keys', resourceId)
  )
  const sslCertificatesHook = useSslCertificate(
    checkResourceId(resourceType, 'ssl-certificates', resourceId)
  )
  const teamsHook = useTeam(checkResourceId(resourceType, 'teams', resourceId))
  const variablesHook = useVariable({
    variableId: checkResourceId(resourceType, 'variables', resourceId),
  })
  const teamsByEnvironmentHook = useTeam(
    checkResourceId(resourceType, 'team-memberships', resourceId)
  )
  const networksHook = useNetwork(
    checkResourceId(resourceType, 'networks', resourceId)
  )
  const subnetsHook = useSubnet(
    checkResourceId(resourceType, 'subnets', resourceId)
  )
  const virtualHostsHook = useVirtualHost(
    checkResourceId(resourceType, 'virtual-hosts', resourceId)
  )
  const credentialsHook = useCredential(
    checkResourceId(resourceType, 'credentials', resourceId)
  )

  return {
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
    /**
     * Team invitations (Teams > Invitations)
     *
     * Currently only used in the resource list page
     *
     * Added here for type consistency
     *
     * @see {useResourceList}
     */
    invitations: {
      data: undefined as
        | Awaited<
            ReturnType<
              typeof devopnessApi.teams.invitations.listTeamInvitations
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
      ...teamsByEnvironmentHook,
      remove: teamsByEnvironmentHook.unlinkTeam,
    },
    networks: networksHook,
    subnets: subnetsHook,
    'virtual-hosts': virtualHostsHook,
    credentials: credentialsHook,
  } satisfies { [key in UseResourceResourceType]: ResourceHook }
}

export type { UseResourceProps, UseResourceData }
export { useResource }
