import { ResourceTypes } from 'src/constants/resourceTypes'
import useApplication from 'src/services/hooks/application'
import useCronJob from 'src/services/hooks/cronJob'
import useDaemon from 'src/services/hooks/daemon'
import useEnvironment from 'src/services/hooks/environment'
import { useNetwork } from 'src/services/hooks/network/network'
import useNetworkRule from 'src/services/hooks/networkRule'
import usePipeline from 'src/services/hooks/pipeline'
import useRole from 'src/services/hooks/role'
import useServer from 'src/services/hooks/server'
import useService from 'src/services/hooks/service'
import useSshKey from 'src/services/hooks/sshKey'
import { useSslCertificate } from 'src/services/hooks/sslCertificate/sslCertificate'
import { useSubnet } from 'src/services/hooks/subnet/subnet'
import useTeam from 'src/services/hooks/team'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'
import { useVariable } from 'src/services/hooks/variables'

type ResourceType =
  | keyof typeof ResourceTypes
  | Omit<string, keyof typeof ResourceTypes>

export type UseResourceProps = {
  resourceType: ResourceType
  resourceId?: number
  teamId?: number
}

type ResourceHooks<SdkModel> = { [key in ResourceTypes]: { data: SdkModel } }
export type UseResourceData<T = ReturnType<typeof useResource>> =
  T extends ResourceHooks<infer DataType> ? DataType : never

export const useResource = ({
  resourceType,
  resourceId,
  teamId,
}: UseResourceProps) => {
  const checkResourceId = (
    resourceName: ResourceType,
    expectedResource: keyof typeof ResourceTypes,
    resourceId?: number
  ) => (resourceName === expectedResource ? resourceId : undefined)

  const applicationHook = useApplication(
    checkResourceId(resourceType, ResourceTypes.applications, resourceId)
  )
  const cronjobHook = useCronJob(
    checkResourceId(resourceType, ResourceTypes.cronjobs, resourceId)
  )
  const daemonsHook = useDaemon(
    checkResourceId(resourceType, ResourceTypes.daemons, resourceId)
  )
  const environmentsHook = useEnvironment(
    checkResourceId(resourceType, ResourceTypes.environments, resourceId)
  )
  const filesHook = useVariable(
    checkResourceId(resourceType, ResourceTypes.files, resourceId)
  )
  const membersHook = useTeamMember(
    teamId,
    checkResourceId(resourceType, ResourceTypes.members, resourceId)
  )
  const networkRulesHook = useNetworkRule(
    checkResourceId(resourceType, ResourceTypes['network-rules'], resourceId)
  )
  const pipelinesHook = usePipeline(
    checkResourceId(resourceType, ResourceTypes.pipelines, resourceId)
  )
  const rolesHook = useRole(
    checkResourceId(resourceType, ResourceTypes.roles, resourceId)
  )
  const serversHook = useServer(
    checkResourceId(resourceType, ResourceTypes['servers'], resourceId)
  )
  const servicesHook = useService(
    checkResourceId(resourceType, ResourceTypes.services, resourceId)
  )
  const sshKeysHook = useSshKey(
    checkResourceId(resourceType, ResourceTypes['ssh-keys'], resourceId)
  )
  const sslCertificatesHook = useSslCertificate(
    checkResourceId(resourceType, ResourceTypes['ssl-certificates'], resourceId)
  )
  const teamsHook = useTeam(
    checkResourceId(resourceType, ResourceTypes.teams, resourceId)
  )
  const variablesHook = useVariable(
    checkResourceId(resourceType, ResourceTypes.variables, resourceId)
  )
  const teamsByEnvironmentHook = useTeam(
    checkResourceId(resourceType, ResourceTypes['team-memberships'], resourceId)
  )
  const networksHook = useNetwork(
    checkResourceId(resourceType, ResourceTypes.networks, resourceId)
  )
  const subnetsHook = useSubnet(
    checkResourceId(resourceType, ResourceTypes.subnets, resourceId)
  )

  return {
    [ResourceTypes.applications]: applicationHook,
    [ResourceTypes.cronjobs]: cronjobHook,
    [ResourceTypes.daemons]: daemonsHook,
    [ResourceTypes.environments]: environmentsHook,
    [ResourceTypes.files]: filesHook,
    [ResourceTypes.members]: membersHook,
    [ResourceTypes['network-rules']]: networkRulesHook,
    [ResourceTypes.pipelines]: pipelinesHook,
    [ResourceTypes.pipelineSteps]: {
      ...pipelinesHook,
      remove: pipelinesHook.deleteStep,
    },
    [ResourceTypes.roles]: rolesHook,
    [ResourceTypes['servers']]: serversHook,
    [ResourceTypes.services]: servicesHook,
    [ResourceTypes['ssh-keys']]: sshKeysHook,
    [ResourceTypes['ssl-certificates']]: sslCertificatesHook,
    [ResourceTypes.teams]: teamsHook,
    [ResourceTypes.variables]: variablesHook,
    [ResourceTypes['team-memberships']]: {
      ...teamsByEnvironmentHook,
      remove: teamsByEnvironmentHook.unlinkTeam,
    },
    [ResourceTypes.networks]: networksHook,
    [ResourceTypes.subnets]: subnetsHook,
  }
}
